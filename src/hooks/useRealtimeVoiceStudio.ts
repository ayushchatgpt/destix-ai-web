"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { DograhVoiceStatus, VoiceLanguage } from "@/types/dograh";
import { StudioTranscriptTurn } from "@/lib/voiceStudioAgents";
import {
  arrayBufferToBase64,
  base64ToFloat32Pcm,
  computeRmsLevel,
  createPcmWorkletBlobUrl,
  decodeWsJson,
  downsampleToInt16,
} from "@/lib/realtimeAudio";

export interface LiveStudioTurn extends StudioTranscriptTurn {
  id: string;
}

export type ActiveEngineMode = "live-ws" | "sarvam-turn";

interface TokenApiResponse {
  mode: "live" | "fallback";
  wsUrl?: string;
  model?: string;
  fallbackModel?: string;
  agentName?: string;
  voiceName?: string;
  systemInstruction?: string;
  error?: string;
}

interface TurnApiResponse {
  replyText?: string;
  audioBase64?: string;
  mimeType?: string;
  ttsProvider?: string;
  error?: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognitionLike)
  | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function useRealtimeVoiceStudio(agentId: string, defaultLanguage: VoiceLanguage = "en") {
  const [status, setStatus] = useState<DograhVoiceStatus>("idle");
  const [engineMode, setEngineMode] = useState<ActiveEngineMode>("live-ws");
  const [language, setLanguageState] = useState<VoiceLanguage>(defaultLanguage);
  const [error, setError] = useState<string | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micAvailable, setMicAvailable] = useState(true);
  const [liveTurns, setLiveTurns] = useState<LiveStudioTurn[]>([]);
  const [isSendingTurn, setIsSendingTurn] = useState(false);

  const statusRef = useRef<DograhVoiceStatus>(status);
  const isMutedRef = useRef(isMuted);
  const agentIdRef = useRef(agentId);
  const languageRef = useRef(language);
  const gracefulCloseRef = useRef(false);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);
  useEffect(() => {
    agentIdRef.current = agentId;
  }, [agentId]);
  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  const wsRef = useRef<WebSocket | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const workletNodeRef = useRef<AudioWorkletNode | null>(null);
  const scriptNodeRef = useRef<ScriptProcessorNode | null>(null);
  const workletBlobRef = useRef<string | null>(null);

  const playbackCtxRef = useRef<AudioContext | null>(null);
  const nextPlayTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const durationTimerRef = useRef<NodeJS.Timeout | null>(null);
  const callStartedAtRef = useRef<number | null>(null);
  const turnsRef = useRef<LiveStudioTurn[]>([]);

  const updateTurns = useCallback(
    (updater: (prev: LiveStudioTurn[]) => LiveStudioTurn[]) => {
      setLiveTurns((prev) => {
        const next = updater(prev);
        turnsRef.current = next;
        return next;
      });
    },
    []
  );

  const appendDeltaTurn = useCallback(
    (speaker: "agent" | "user", deltaText: string) => {
      const cleaned = deltaText;
      if (!cleaned) return;
      updateTurns((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.speaker === speaker && last.id.endsWith("-open")) {
          const updated = prev.slice(0, -1);
          updated.push({ ...last, text: last.text + cleaned });
          return updated;
        }
        return [
          ...prev,
          {
            id: `${speaker}-${Date.now()}-open`,
            speaker,
            text: cleaned.trimStart(),
          },
        ];
      });
    },
    [updateTurns]
  );

  const finalizeOpenTurns = useCallback(() => {
    updateTurns((prev) =>
      prev.map((t) =>
        t.id.endsWith("-open") ? { ...t, id: t.id.replace(/-open$/, "") } : t
      )
    );
  }, [updateTurns]);

  const clearAudioPlaybackQueue = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {}
    });
    activeSourcesRef.current.clear();
    if (playbackCtxRef.current) {
      nextPlayTimeRef.current = playbackCtxRef.current.currentTime;
    } else {
      nextPlayTimeRef.current = 0;
    }
    if (fallbackAudioRef.current) {
      fallbackAudioRef.current.pause();
      fallbackAudioRef.current = null;
    }
    setIsSpeaking(false);
  }, []);

  const cleanupResources = useCallback(() => {
    gracefulCloseRef.current = true;
    if (durationTimerRef.current) {
      clearInterval(durationTimerRef.current);
      durationTimerRef.current = null;
    }
    callStartedAtRef.current = null;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close(1000, "call ended");
      } catch {}
      wsRef.current = null;
    }

    if (workletNodeRef.current) {
      try {
        workletNodeRef.current.disconnect();
      } catch {}
      workletNodeRef.current = null;
    }
    if (scriptNodeRef.current) {
      try {
        scriptNodeRef.current.disconnect();
      } catch {}
      scriptNodeRef.current = null;
    }
    if (workletBlobRef.current) {
      URL.revokeObjectURL(workletBlobRef.current);
      workletBlobRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (inputCtxRef.current && inputCtxRef.current.state !== "closed") {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }

    clearAudioPlaybackQueue();
    if (playbackCtxRef.current && playbackCtxRef.current.state !== "closed") {
      playbackCtxRef.current.close().catch(() => {});
      playbackCtxRef.current = null;
    }

    setAudioLevel(0);
    setIsMuted(false);
  }, [clearAudioPlaybackQueue]);

  useEffect(() => {
    return () => {
      cleanupResources();
    };
  }, [cleanupResources]);

  const schedulePcmPlayback = useCallback((base64Pcm: string) => {
    if (!playbackCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      playbackCtxRef.current = new Ctx({ sampleRate: 24000 });
    }
    const ctx = playbackCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const float32 = base64ToFloat32Pcm(base64Pcm);
    if (!float32.length) return;

    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.copyToChannel(new Float32Array(float32), 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now + 0.02, nextPlayTimeRef.current);
    nextPlayTimeRef.current = startAt + buffer.duration;

    activeSourcesRef.current.add(source);
    setIsSpeaking(true);
    setAudioLevel(Math.max(28, computeRmsLevel(float32)));

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsSpeaking(false);
        setAudioLevel(0);
      }
    };
    source.start(startAt);
  }, []);

  const playBase64AudioClip = useCallback(
    (base64: string, mimeType = "audio/mpeg") => {
      clearAudioPlaybackQueue();
      const audio = new Audio(`data:${mimeType};base64,${base64}`);
      fallbackAudioRef.current = audio;
      setIsSpeaking(true);
      setAudioLevel(55);
      audio.onended = () => {
        setIsSpeaking(false);
        setAudioLevel(0);
        fallbackAudioRef.current = null;
      };
      audio.onerror = () => {
        setIsSpeaking(false);
        setAudioLevel(0);
      };
      audio.play().catch(() => {
        setIsSpeaking(false);
      });
    },
    [clearAudioPlaybackQueue]
  );

  const runSarvamTurn = useCallback(
    async (userText: string, appendUserBubble = true) => {
      if (appendUserBubble) {
        updateTurns((prev) => [
          ...prev,
          { id: `user-${Date.now()}`, speaker: "user", text: userText },
        ]);
      }

      setIsSendingTurn(true);
      try {
        const historyPayload = turnsRef.current.slice(-6).map((t) => ({
          role: (t.speaker === "user" ? "user" : "assistant") as "user" | "assistant",
          content: t.text,
        }));

        const res = await fetch("/api/voice-studio/turn", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agentId: agentIdRef.current,
            language: languageRef.current,
            history: historyPayload,
            userMessage: userText,
          }),
        });

        const data = (await res.json()) as TurnApiResponse;
        if (data.replyText) {
          updateTurns((prev) => [
            ...prev,
            {
              id: `agent-${Date.now()}`,
              speaker: "agent",
              text: data.replyText!,
            },
          ]);
          if (data.audioBase64) {
            playBase64AudioClip(data.audioBase64, data.mimeType || "audio/mpeg");
          }
        }
      } catch (err) {
        console.warn("Fallback turn error:", err);
      } finally {
        setIsSendingTurn(false);
      }
    },
    [playBase64AudioClip, updateTurns]
  );

  const startDurationTimer = useCallback(() => {
    if (durationTimerRef.current) clearInterval(durationTimerRef.current);
    callStartedAtRef.current = Date.now();
    setCallDuration(0);
    durationTimerRef.current = setInterval(() => {
      if (callStartedAtRef.current) {
        setCallDuration(Math.floor((Date.now() - callStartedAtRef.current) / 1000));
      }
    }, 1000);
  }, []);

  const activateSarvamTurnSession = useCallback(
    async (hasMic: boolean) => {
      setEngineMode("sarvam-turn");
      setStatus("connected");
      startDurationTimer();

      await runSarvamTurn(
        "The caller just connected. Greet them warmly in 1 brief sentence.",
        false
      );

      if (!hasMic) return;
      const Rec = getSpeechRecognitionConstructor();
      if (!Rec) return;

      const rec = new Rec();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang =
        languageRef.current === "hi"
          ? "hi-IN"
          : languageRef.current === "ar"
          ? "ar-AE"
          : "en-US";

      rec.onresult = (event) => {
        if (isMutedRef.current) return;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i];
          if (item.isFinal) {
            const spoken = item[0]?.transcript?.trim();
            if (spoken) {
              runSarvamTurn(spoken, true);
            }
          }
        }
      };

      rec.onerror = () => {};
      rec.onend = () => {
        if (
          !gracefulCloseRef.current &&
          statusRef.current === "connected" &&
          recognitionRef.current === rec
        ) {
          try {
            rec.start();
          } catch {}
        }
      };

      try {
        rec.start();
        recognitionRef.current = rec;
      } catch {}
    },
    [runSarvamTurn, startDurationTimer]
  );

  const startMicPcmStreaming = useCallback(async (stream: MediaStream, ws: WebSocket) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new AudioCtx();
    inputCtxRef.current = ctx;
    if (ctx.state === "suspended") await ctx.resume();

    const source = ctx.createMediaStreamSource(stream);
    const handleSamples = (float32: Float32Array) => {
      if (isMutedRef.current || ws.readyState !== WebSocket.OPEN) return;
      const level = computeRmsLevel(float32);
      if (activeSourcesRef.current.size === 0) {
        setAudioLevel(level);
      }
      const int16 = downsampleToInt16(float32, ctx.sampleRate, 16000);
      const b64 = arrayBufferToBase64(int16.buffer as ArrayBuffer);
      ws.send(
        JSON.stringify({
          realtimeInput: {
            mediaChunks: [{ mimeType: "audio/pcm;rate=16000", data: b64 }],
          },
        })
      );
    };

    try {
      if (ctx.audioWorklet) {
        const blobUrl = createPcmWorkletBlobUrl();
        workletBlobRef.current = blobUrl;
        await ctx.audioWorklet.addModule(blobUrl);
        const worklet = new AudioWorkletNode(ctx, "pcm-capture-processor");
        worklet.port.onmessage = (ev) => {
          if (ev.data instanceof Float32Array) {
            handleSamples(ev.data);
          }
        };
        source.connect(worklet);
        workletNodeRef.current = worklet;
        return;
      }
    } catch (err) {
      console.warn("AudioWorklet unavailable, falling back to ScriptProcessor:", err);
    }

    const processor = ctx.createScriptProcessor(4096, 1, 1);
    processor.onaudioprocess = (ev) => {
      handleSamples(ev.inputBuffer.getChannelData(0));
    };
    source.connect(processor);
    processor.connect(ctx.destination);
    scriptNodeRef.current = processor;
  }, []);

  const startCall = useCallback(async () => {
    if (statusRef.current === "connecting" || statusRef.current === "connected") {
      return;
    }

    gracefulCloseRef.current = false;
    setError(null);
    setStatus("connecting");
    updateTurns(() => []);

    // Initialize output AudioContext inside user gesture to satisfy autoplay policy
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      playbackCtxRef.current = new Ctx({ sampleRate: 24000 });
      if (playbackCtxRef.current.state === "suspended") {
        await playbackCtxRef.current.resume();
      }
    } catch {}

    // Acquire mic in parallel with ephemeral session token minting
    const micPromise = (async (): Promise<MediaStream | null> => {
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        return null;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            channelCount: 1,
          },
        });
        setMicAvailable(true);
        return stream;
      } catch {
        setMicAvailable(false);
        return null;
      }
    })();

    const tokenPromise = fetch("/api/voice-studio/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        agentId: agentIdRef.current,
        language: languageRef.current,
      }),
    })
      .then((r) => r.json() as Promise<TokenApiResponse>)
      .catch((): TokenApiResponse => ({ mode: "fallback" }));

    const [stream, tokenData] = await Promise.all([micPromise, tokenPromise]);
    micStreamRef.current = stream;

    // If no mic or server selected fallback mode, use resilient Sarvam interactive voice turn engine
    if (!stream || tokenData.mode !== "live" || !tokenData.wsUrl) {
      await activateSarvamTurnSession(Boolean(stream));
      return;
    }

    setEngineMode("live-ws");

    const ws = new WebSocket(tokenData.wsUrl);
    ws.binaryType = "arraybuffer";
    wsRef.current = ws;

    let setupConfirmed = false;
    const connectTimeout = setTimeout(() => {
      if (!setupConfirmed && !gracefulCloseRef.current) {
        try {
          ws.close();
        } catch {}
        activateSarvamTurnSession(true);
      }
    }, 6500);

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          setup: {
            model: tokenData.model || "models/gemini-2.5-flash-native-audio-latest",
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: tokenData.voiceName || "Aoede",
                  },
                },
              },
            },
            systemInstruction: {
              parts: [{ text: tokenData.systemInstruction || "" }],
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
          },
        })
      );
    };

    ws.onmessage = async (event) => {
      const msg = await decodeWsJson(event.data);
      if (!msg) return;

      if ("setupComplete" in msg) {
        setupConfirmed = true;
        clearTimeout(connectTimeout);
        setStatus("connected");
        startDurationTimer();
        await startMicPcmStreaming(stream, ws);

        // Prompt immediate natural welcome greeting when the caller connects
        ws.send(
          JSON.stringify({
            clientContent: {
              turns: [
                {
                  role: "user",
                  parts: [
                    {
                      text: "The caller just joined the line. Greet them naturally in one brief sentence.",
                    },
                  ],
                },
              ],
              turnComplete: true,
            },
          })
        );
        return;
      }

      const sc = msg.serverContent as
        | {
            interrupted?: boolean;
            turnComplete?: boolean;
            inputTranscription?: { text?: string };
            outputTranscription?: { text?: string };
            modelTurn?: {
              parts?: Array<{
                inlineData?: { mimeType?: string; data?: string };
              }>;
            };
          }
        | undefined;

      if (!sc) return;

      if (sc.interrupted) {
        clearAudioPlaybackQueue();
        finalizeOpenTurns();
      }
      if (sc.inputTranscription?.text) {
        appendDeltaTurn("user", sc.inputTranscription.text);
      }
      if (sc.outputTranscription?.text) {
        appendDeltaTurn("agent", sc.outputTranscription.text);
      }
      if (sc.modelTurn?.parts) {
        for (const part of sc.modelTurn.parts) {
          if (
            part.inlineData?.mimeType?.startsWith("audio/pcm") &&
            part.inlineData.data
          ) {
            schedulePcmPlayback(part.inlineData.data);
          }
        }
      }
      if (sc.turnComplete) {
        finalizeOpenTurns();
      }
    };

    ws.onerror = () => {
      clearTimeout(connectTimeout);
      if (!setupConfirmed && !gracefulCloseRef.current) {
        activateSarvamTurnSession(true);
      }
    };

    ws.onclose = () => {
      clearTimeout(connectTimeout);
      if (!gracefulCloseRef.current && !setupConfirmed) {
        activateSarvamTurnSession(true);
      } else if (!gracefulCloseRef.current && statusRef.current === "connected") {
        cleanupResources();
        setStatus("ended");
      }
    };
  }, [
    activateSarvamTurnSession,
    appendDeltaTurn,
    cleanupResources,
    clearAudioPlaybackQueue,
    finalizeOpenTurns,
    schedulePcmPlayback,
    startDurationTimer,
    startMicPcmStreaming,
    updateTurns,
  ]);

  const sendTextTurn = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      if (
        engineMode === "live-ws" &&
        wsRef.current &&
        wsRef.current.readyState === WebSocket.OPEN
      ) {
        updateTurns((prev) => [
          ...prev,
          { id: `user-${Date.now()}`, speaker: "user", text: trimmed },
        ]);
        wsRef.current.send(
          JSON.stringify({
            clientContent: {
              turns: [{ role: "user", parts: [{ text: trimmed }] }],
              turnComplete: true,
            },
          })
        );
        return;
      }

      await runSarvamTurn(trimmed, true);
    },
    [engineMode, runSarvamTurn, updateTurns]
  );

  const endCall = useCallback(() => {
    cleanupResources();
    setStatus("ended");
  }, [cleanupResources]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (micStreamRef.current) {
        micStreamRef.current.getAudioTracks().forEach((t) => {
          t.enabled = !next;
        });
      }
      return next;
    });
  }, []);

  const setLanguage = useCallback((lang: VoiceLanguage) => {
    if (statusRef.current === "connecting" || statusRef.current === "connected") {
      return;
    }
    setLanguageState(lang);
    setError(null);
  }, []);

  return {
    status,
    engineMode,
    language,
    setLanguage,
    error,
    callDuration,
    audioLevel,
    isMuted,
    isSpeaking,
    micAvailable,
    liveTurns,
    isSendingTurn,
    startCall,
    endCall,
    toggleMute,
    sendTextTurn,
    playBase64AudioClip,
  };
}
