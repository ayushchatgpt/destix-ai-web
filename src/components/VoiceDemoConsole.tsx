"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  PhoneOff,
  Volume2,
  Sparkles,
  Building2,
  ShoppingCart,
  CreditCard,
  Calendar,
  Loader2,
  Globe,
  ChevronRight,
  User,
  ShieldCheck,
  Send,
  Play,
} from "lucide-react";
import { VOICE_STUDIO_AGENTS } from "@/lib/voiceStudioAgents";
import { useRealtimeVoiceStudio } from "@/hooks/useRealtimeVoiceStudio";

interface VoiceDemoConsoleProps {
  onOpenBooking?: () => void;
  initialAgentId?: string;
}

type StudioTab = "voice-agents" | "enterprise" | "tts" | "stt";

const AGENT_ICONS: Record<string, React.ReactNode> = {
  "south-delhi-luxury": <Building2 className="w-5 h-5 text-[#B88746]" />,
  "delhi-ncr-investor": <Sparkles className="w-5 h-5 text-[#B88746]" />,
  "cart-recovery": <ShoppingCart className="w-5 h-5 text-emerald-500" />,
  "emi-reminder": <CreditCard className="w-5 h-5 text-amber-500" />,
  "clinic-booking": <Calendar className="w-5 h-5 text-[#B88746]" />,
};

const REGIONAL_DEMO_PRESETS = [
  {
    id: "delhi-ncr",
    label: "Delhi NCR",
    meta: "Hindi / EN · +91 Tata PRI",
    agentId: "south-delhi-luxury",
    language: "hi" as const,
  },
  {
    id: "london-uk",
    label: "London UK",
    meta: "English · +44 BT SIP",
    agentId: "clinic-booking",
    language: "en" as const,
  },
  {
    id: "dubai-uae",
    label: "Dubai UAE",
    meta: "EN / Arabic · +971 TDRA",
    agentId: "delhi-ncr-investor",
    language: "en" as const,
  },
  {
    id: "us-texas",
    label: "US Texas",
    meta: "STIR/SHAKEN A · +1 512",
    agentId: "emi-reminder",
    language: "en" as const,
  },
];

export function VoiceDemoConsole({ onOpenBooking, initialAgentId }: VoiceDemoConsoleProps) {
  const [activeRegionId, setActiveRegionId] = useState<string>("delhi-ncr");
  const [prevInitialAgentId, setPrevInitialAgentId] = useState(initialAgentId);
  const [selectedAgent, setSelectedAgent] = useState(
    () =>
      (initialAgentId &&
        VOICE_STUDIO_AGENTS.find((a) => a.id === initialAgentId)) ||
      VOICE_STUDIO_AGENTS[0]
  );

  if (initialAgentId !== prevInitialAgentId) {
    setPrevInitialAgentId(initialAgentId);
    const matched = initialAgentId
      ? VOICE_STUDIO_AGENTS.find((a) => a.id === initialAgentId)
      : undefined;
    if (matched) {
      setSelectedAgent(matched);
    }
  }
  const [activeTab, setActiveTab] = useState<StudioTab>("voice-agents");
  const [chatInput, setChatInput] = useState("");
  const [ttsSampleText, setTtsSampleText] = useState(
    "Good evening. DestiX AI has reserved your private consultation for Thursday at 4:30 PM and dispatched the calendar pass to WhatsApp."
  );
  const [isSynthesizingTts, setIsSynthesizingTts] = useState(false);
  const [ttsProviderLabel, setTtsProviderLabel] = useState<string | null>(null);
  const [sttText, setSttText] = useState("");
  const [isListeningStt, setIsListeningStt] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const sttRecRef = useRef<{ stop: () => void } | null>(null);

  const {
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
    latencyMetrics,
    prefetchSessionToken,
    startCall,
    endCall,
    resetSession,
    toggleMute,
    sendTextTurn,
    playBase64AudioClip,
  } = useRealtimeVoiceStudio(selectedAgent.id, "en");

  const isConnected = status === "connected";
  const isConnecting = status === "connecting";

  // Auto-scroll live transcript panel smoothly when new turns stream in
  useEffect(() => {
    if (liveTurns.length > 0) {
      transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [liveTurns]);

  useEffect(() => {
    return () => {
      sttRecRef.current?.stop();
    };
  }, []);

  // Audio spectrum visualizer animation driven by real Web Audio RMS levels
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      phase += isConnected ? 0.14 : 0.03;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barCount = 36;
      const barWidth = 3;
      const gap = (canvas.width - barCount * barWidth) / (barCount - 1);
      const energyBoost = Math.max(0.2, audioLevel / 100);

      for (let i = 0; i < barCount; i++) {
        let height = 4;
        if (isConnected) {
          const sinVal = Math.sin(phase + i * 0.35);
          const cosVal = Math.cos(phase * 1.6 + i * 0.2);
          height = Math.max(5, Math.abs(sinVal * cosVal) * 42 * (0.45 + energyBoost) + 5);
        } else if (isConnecting) {
          height = Math.max(4, (Math.sin(phase * 3 + i * 0.25) + 1) * 12 + 4);
        }

        const x = i * (barWidth + gap);
        const y = (canvas.height - height) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + height);
        gradient.addColorStop(0, "#B88746");
        gradient.addColorStop(1, "#D4A373");

        ctx.fillStyle = isConnected || isConnecting ? gradient : "rgba(184, 135, 70, 0.25)";
        ctx.fillRect(x, y, barWidth, height);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isConnected, isConnecting, audioLevel]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSendQuickText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatInput("");
    await sendTextTurn(msg);
  };

  const handleSynthesizePreview = async () => {
    if (!ttsSampleText.trim() || isSynthesizingTts) return;
    setIsSynthesizingTts(true);
    setTtsProviderLabel(null);
    try {
      const res = await fetch("/api/voice-studio/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ttsOnly: true,
          text: ttsSampleText,
          agentId: selectedAgent.id,
          language,
        }),
      });
      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
        ttsProvider?: string;
      };
      if (data.audioBase64) {
        setTtsProviderLabel(data.ttsProvider || "neural");
        playBase64AudioClip(data.audioBase64, data.mimeType || "audio/mpeg");
      }
    } finally {
      setIsSynthesizingTts(false);
    }
  };

  const handleToggleSttPreview = () => {
    if (isListeningStt) {
      sttRecRef.current?.stop();
      setIsListeningStt(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };
    const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) {
      setSttText("Live browser SpeechRecognition requires Chrome, Edge, or Safari.");
      return;
    }
    const rec = new Rec();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = language === "hi" ? "hi-IN" : language === "ar" ? "ar-AE" : "en-US";
    rec.onresult = (ev) => {
      const joined = Array.from(ev.results)
        .map((r) => r[0]?.transcript || "")
        .join(" ")
        .trim();
      setSttText(joined);
    };
    rec.onerror = () => setIsListeningStt(false);
    rec.onend = () => setIsListeningStt(false);
    rec.start();
    sttRecRef.current = rec;
    setIsListeningStt(true);
  };

  const pulseScale = isConnected ? 1 + Math.min(0.18, audioLevel / 500) : 1;
  const displayedTranscript =
    liveTurns.length > 0
      ? liveTurns
      : selectedAgent.transcript.map((t, idx) => ({
          ...t,
          id: `preview-${selectedAgent.id}-${idx}`,
        }));

  return (
    <section
      id="voice-console"
      onMouseEnter={() => {
        prefetchSessionToken();
      }}
      onTouchStart={() => {
        prefetchSessionToken();
      }}
      onFocus={() => {
        prefetchSessionToken();
      }}
      className="scroll-mt-28 bg-[#0C0A09] text-[#F6EFE2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-[#2D2824] relative overflow-hidden selection:bg-[#B88746]/20"
    >
      {/* Background Luxury Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#2563EB]/10 via-[#B88746]/5 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1917] border border-[#2563EB]/40 text-[#60A5FA] text-xs font-mono tracking-wider uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>(04) INTERACTIVE REGIONAL VOICE STUDIO</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F6EFE2] tracking-tight mb-4">
            Test Production Voice Agents In Real Time
          </h2>

          <p className="text-sm sm:text-base text-[#A8A29E] leading-relaxed mb-6">
            Switch deployment markets below and speak live across regional SIP personas—powered by real-time bidirectional native audio at sub-500ms parity.
          </p>

          {/* Regional Quick-Switcher */}
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-[#131210] border border-[#2D2824]">
            {REGIONAL_DEMO_PRESETS.map((preset) => {
              const isSelected = activeRegionId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={isConnected || isConnecting}
                  onClick={() => {
                    if (liveTurns.length > 0) resetSession();
                    setActiveRegionId(preset.id);
                    const agent = VOICE_STUDIO_AGENTS.find((a) => a.id === preset.agentId);
                    if (agent) setSelectedAgent(agent);
                    setLanguage(preset.language);
                    prefetchSessionToken();
                  }}
                  className={`px-3.5 py-2 rounded-xl text-left transition-all cursor-pointer disabled:opacity-60 ${
                    isSelected
                      ? "bg-[#2563EB] text-white shadow-sm"
                      : "bg-transparent hover:bg-[#1C1917] text-[#C5BDB1]"
                  }`}
                >
                  <div className="text-xs font-semibold">{preset.label}</div>
                  <div className={`text-[10px] font-mono ${isSelected ? "text-blue-100" : "text-[#888277]"}`}>
                    {preset.meta}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Navigation Strip */}
        <div className="flex items-center justify-between border-b border-[#2D2824] pb-4 mb-8 gap-3">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("voice-agents")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === "voice-agents"
                  ? "bg-[#1C1917] text-[#B88746] border border-[#B88746]/40 shadow-xs"
                  : "text-[#888277] hover:text-[#F6EFE2]"
              }`}
            >
              <span className="text-base font-serif">अ</span>
              <span>Voice Agents (Live)</span>
            </button>
            <button
              onClick={() => setActiveTab("enterprise")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === "enterprise"
                  ? "bg-[#1C1917] text-[#B88746] border border-[#B88746]/40"
                  : "text-[#888277] hover:text-[#F6EFE2]"
              }`}
            >
              Enterprise Hub
            </button>
            <button
              onClick={() => setActiveTab("tts")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === "tts"
                  ? "bg-[#1C1917] text-[#B88746] border border-[#B88746]/40"
                  : "text-[#888277] hover:text-[#F6EFE2]"
              }`}
            >
              Text to Speech
            </button>
            <button
              onClick={() => setActiveTab("stt")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeTab === "stt"
                  ? "bg-[#1C1917] text-[#B88746] border border-[#B88746]/40"
                  : "text-[#888277] hover:text-[#F6EFE2]"
              }`}
            >
              Speech to Text
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-[#888277]">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>
              {isConnected
                ? engineMode === "live-ws"
                  ? "Live Native Audio Stream"
                  : "DestiX Neural Voice Active"
                : "Global Real-Time Sandbox Ready"}
            </span>
          </div>
        </div>

        {/* Sub-panels for TTS & STT utility tabs */}
        {activeTab === "tts" && (
          <div className="mb-8 p-6 rounded-3xl bg-[#131210] border border-[#2D2824] flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-serif text-[#F6EFE2]">
                  Live Neural Text-to-Speech Sandbox ({selectedAgent.agentName})
                </h3>
                <p className="text-xs text-[#888277]">
                  Audition DestiX low-latency neural speech synthesis in your selected global language.
                </p>
              </div>
              {ttsProviderLabel && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono">
                  Synthesized via {ttsProviderLabel}
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={ttsSampleText}
                onChange={(e) => setTtsSampleText(e.target.value)}
                placeholder="Type any sentence to audition live voice..."
                className="flex-1 px-4 py-3 rounded-xl bg-[#1C1917] border border-[#2D2824] text-sm text-[#F6EFE2] placeholder-[#888277] focus:outline-none focus:border-[#B88746]"
              />
              <button
                onClick={handleSynthesizePreview}
                disabled={isSynthesizingTts}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#B88746] to-[#D4A373] text-[#0C0A09] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isSynthesizingTts ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4 fill-[#0C0A09]" />
                )}
                <span>Synthesize &amp; Play</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "stt" && (
          <div className="mb-8 p-6 rounded-3xl bg-[#131210] border border-[#2D2824] flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-serif text-[#F6EFE2]">
                  Real-Time Speech Recognition Preview
                </h3>
                <p className="text-xs text-[#888277]">
                  Speak into your microphone to benchmark live browser ASR capture before invoking LLM reasoning.
                </p>
              </div>
              <button
                onClick={handleToggleSttPreview}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer ${
                  isListeningStt
                    ? "bg-rose-600 text-white"
                    : "bg-gradient-to-r from-[#B88746] to-[#D4A373] text-[#0C0A09]"
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>{isListeningStt ? "Stop Mic Capture" : "Test Live Transcription"}</span>
              </button>
            </div>
            <div className="min-h-[64px] p-4 rounded-xl bg-[#1C1917] border border-[#2D2824] text-sm text-[#F6EFE2]">
              {sttText || "Spoken words will appear here in real time..."}
            </div>
          </div>
        )}

        {activeTab === "enterprise" && (
          <div className="mb-8 p-5 rounded-3xl bg-[#131210] border border-[#B88746]/30 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-[#1C1917] border border-[#2D2824]">
              <div className="text-[#B88746] font-mono uppercase text-[10px] mb-1">Global Edge Regions</div>
              <div className="text-[#F6EFE2] font-semibold">London • Dubai • New York • Mumbai</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#1C1917] border border-[#2D2824]">
              <div className="text-[#B88746] font-mono uppercase text-[10px] mb-1">Carrier Interconnect</div>
              <div className="text-[#F6EFE2] font-semibold">Twilio Elastic SIP • Tata PRI • Airtel</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#1C1917] border border-[#2D2824]">
              <div className="text-[#B88746] font-mono uppercase text-[10px] mb-1">Turnkey Compliance</div>
              <div className="text-[#F6EFE2] font-semibold">TRAI DLT • DPDP 2023 • GDPR Ready</div>
            </div>
          </div>
        )}

        {/* 3-Column Studio Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#131210] border border-[#2D2824] rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl relative">
          {/* Column 1: Choose an Agent (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#2D2824] pb-6 lg:pb-0 lg:pr-6">
            <div>
              <div className="text-xs font-mono text-[#888277] uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Choose an agent</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold">
                  All {VOICE_STUDIO_AGENTS.length} Live
                </span>
              </div>

              <div className="space-y-2">
                {VOICE_STUDIO_AGENTS.map((agent) => {
                  const isSelected = selectedAgent.id === agent.id;
                  return (
                    <button
                      key={agent.id}
                      onClick={() => {
                        resetSession();
                        setSelectedAgent(agent);
                        prefetchSessionToken();
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl flex items-start gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#1C1917] border border-[#B88746] text-[#F6EFE2] shadow-lg shadow-[#B88746]/5"
                          : "bg-transparent hover:bg-[#1C1917]/50 text-[#A8A29E] hover:text-[#F6EFE2] border border-transparent"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-xl shrink-0 mt-0.5 ${
                          isSelected
                            ? "bg-[#B88746]/15 text-[#B88746]"
                            : "bg-[#1C1917] text-[#888277]"
                        }`}
                      >
                        {AGENT_ICONS[agent.id] || <Volume2 className="w-5 h-5 text-[#B88746]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className="text-xs sm:text-sm font-semibold truncate text-[#F6EFE2]">
                            {agent.name}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
                        </div>
                        <div className="text-[11px] text-[#888277] truncate">
                          {agent.category}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Language Selector Pill */}
            <div className="mt-6 pt-4 border-t border-[#2D2824]">
              <div className="text-[10px] font-mono text-[#888277] uppercase tracking-wider mb-2">
                Global Language Mode
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#1C1917] rounded-xl border border-[#2D2824]">
                <button
                  onClick={() => {
                    if (liveTurns.length > 0) resetSession();
                    setLanguage("en");
                  }}
                  disabled={isConnected || isConnecting}
                  className={`py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer disabled:opacity-60 ${
                    language === "en"
                      ? "bg-[#B88746] text-[#0C0A09] font-bold shadow-xs"
                      : "text-[#888277] hover:text-[#F6EFE2]"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    if (liveTurns.length > 0) resetSession();
                    setLanguage("ar");
                  }}
                  disabled={isConnected || isConnecting}
                  className={`py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer disabled:opacity-60 ${
                    language === "ar"
                      ? "bg-[#B88746] text-[#0C0A09] font-bold shadow-xs"
                      : "text-[#888277] hover:text-[#F6EFE2]"
                  }`}
                >
                  العربية
                </button>
                <button
                  onClick={() => {
                    if (liveTurns.length > 0) resetSession();
                    setLanguage("hi");
                  }}
                  disabled={isConnected || isConnecting}
                  className={`py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer disabled:opacity-60 ${
                    language === "hi"
                      ? "bg-[#B88746] text-[#0C0A09] font-bold shadow-xs"
                      : "text-[#888277] hover:text-[#F6EFE2]"
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Central Studio Canvas with Glowing Voice Sphere (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 sm:p-6 text-center relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#2D2824]">
            <div
              className="absolute inset-0 opacity-[0.15] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#B88746 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center w-full max-w-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1917] border border-[#2D2824] text-[11px] font-mono text-[#B88746] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{selectedAgent.badge}</span>
                <span className="text-[#888277]">•</span>
                <span>
                  {latencyMetrics.lastTurnTtfaMs !== null
                    ? `Live TTFA: ${latencyMetrics.lastTurnTtfaMs}ms`
                    : selectedAgent.latency}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif text-[#F6EFE2] mb-1">
                {selectedAgent.name}
              </h3>
              <p className="text-xs text-[#888277] mb-8">
                Autonomous voice consultant with natural conversational inflection.
              </p>

              {/* Glowing Luxury Voice Sphere */}
              <div className="relative flex items-center justify-center my-4">
                <div
                  className={`w-56 h-56 sm:w-64 sm:h-64 rounded-full transition-transform duration-150 ease-out flex items-center justify-center ${
                    isConnected
                      ? isSpeaking
                        ? "bg-gradient-to-br from-[#B88746]/50 via-emerald-500/30 to-teal-500/15 shadow-[0_0_100px_rgba(184,135,70,0.45)]"
                        : "bg-gradient-to-br from-[#B88746]/35 via-emerald-500/20 to-teal-500/10 shadow-[0_0_80px_rgba(184,135,70,0.3)]"
                      : isConnecting
                      ? "bg-gradient-to-br from-[#B88746]/20 via-[#B88746]/10 to-transparent animate-pulse shadow-[0_0_60px_rgba(184,135,70,0.2)]"
                      : "bg-gradient-to-br from-[#B88746]/15 via-[#1C1917] to-transparent shadow-[0_0_50px_rgba(184,135,70,0.1)] hover:shadow-[0_0_70px_rgba(184,135,70,0.25)]"
                  }`}
                  style={{ transform: `scale(${pulseScale})` }}
                >
                  <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#131210]/90 border border-[#B88746]/30 flex flex-col items-center justify-center gap-2.5 backdrop-blur-md">
                    {!isConnected ? (
                      <button
                        onClick={startCall}
                        disabled={isConnecting}
                        className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#B88746] to-[#D4A373] text-[#0C0A09] font-bold text-xs sm:text-sm shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {isConnecting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#0C0A09]" />
                            <span>Connecting...</span>
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 text-[#0C0A09]" />
                            <span>Start Speaking</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={endCall}
                          className="px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <PhoneOff className="w-4 h-4" />
                          <span>End ({formatTime(callDuration)})</span>
                        </button>
                        {micAvailable && (
                          <button
                            onClick={toggleMute}
                            className="px-3.5 py-1.5 rounded-full bg-[#1C1917] border border-[#2D2824] text-[11px] font-mono text-[#F6EFE2] hover:border-[#B88746] flex items-center gap-1.5 cursor-pointer"
                          >
                            {isMuted ? (
                              <>
                                <MicOff className="w-3.5 h-3.5 text-rose-400" />
                                <span>Muted</span>
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Mic Live</span>
                              </>
                            )}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              <canvas
                ref={canvasRef}
                width={280}
                height={48}
                className="w-full max-w-[260px] h-12 my-2"
              />

              <p className="text-xs text-[#888277] max-w-xs mt-2">
                {isConnected
                  ? !micAvailable
                    ? `${selectedAgent.agentName} connected (Text + Voice mode — mic not detected). Type on the right to talk.`
                    : isSpeaking
                    ? `${selectedAgent.agentName} is speaking — interrupt naturally anytime.`
                    : isSendingTurn
                    ? `${selectedAgent.agentName} is thinking...`
                    : `${selectedAgent.agentName} is listening — speak naturally now.`
                  : isConnecting
                  ? "Connecting real-time audio session..."
                  : `Press Start Speaking to talk live with ${selectedAgent.agentName}.`}
              </p>

              {error && (
                <p className="mt-2 text-[11px] text-amber-400">{error}</p>
              )}

              {(latencyMetrics.connectMs !== null ||
                latencyMetrics.lastTurnTtfaMs !== null) && (
                <div className="mt-4 w-full grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#1C1917] border border-[#2D2824] flex items-center justify-between">
                    <span className="text-[#888277]">Connect</span>
                    <span className="text-[#F6EFE2]">
                      {latencyMetrics.connectMs !== null
                        ? `${latencyMetrics.connectMs}ms`
                        : "—"}
                    </span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#1C1917] border border-[#2D2824] flex items-center justify-between">
                    <span className="text-[#888277]">Turn TTFA</span>
                    <span className="text-emerald-400 font-semibold">
                      {latencyMetrics.lastTurnTtfaMs !== null
                        ? `${latencyMetrics.lastTurnTtfaMs}ms`
                        : "—"}
                    </span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#1C1917] border border-[#2D2824] flex items-center justify-between">
                    <span className="text-[#888277]">Avg TTFA</span>
                    <span className="text-[#B88746]">
                      {latencyMetrics.avgTurnTtfaMs !== null
                        ? `${latencyMetrics.avgTurnTtfaMs}ms`
                        : "—"}
                    </span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-[#1C1917] border border-[#2D2824] flex items-center justify-between">
                    <span className="text-[#888277]">Audio Buffer</span>
                    <span className="text-[#F6EFE2]">
                      {engineMode === "live-ws"
                        ? `${latencyMetrics.clientBufferMs}ms`
                        : "HTTP clip"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Live & Illustrative Transcript (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between pl-0 lg:pl-4">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between pb-4 border-b border-[#2D2824] mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-[#F6EFE2]">
                    {liveTurns.length > 0 ? "Live conversation" : "Illustrative transcript"}
                  </h4>
                  <p className="text-[11px] text-[#888277]">
                    {liveTurns.length > 0 ? "Real-time call stream" : "Conversational dialogue preview"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1C1917] border border-[#2D2824] text-xs text-[#B88746]">
                  <User className="w-3.5 h-3.5 text-[#B88746]" />
                  <span>{selectedAgent.agentName}</span>
                </div>
              </div>

              <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
                {displayedTranscript.map((turn) => (
                  <div
                    key={turn.id}
                    className={`flex flex-col ${
                      turn.speaker === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[90%] p-3.5 text-xs leading-relaxed ${
                        turn.speaker === "agent"
                          ? "bg-[#1C1917] text-[#F6EFE2] rounded-2xl rounded-tl-sm border border-[#2D2824] shadow-md"
                          : "bg-[#B88746]/15 text-[#F6EFE2] rounded-2xl rounded-tr-sm border border-[#B88746]/40 shadow-md"
                      }`}
                    >
                      <div className="text-[10px] font-mono text-[#888277] mb-1">
                        {turn.speaker === "agent" ? selectedAgent.agentName : "Caller"}
                      </div>
                      {turn.text}
                    </div>
                  </div>
                ))}

                {isConnected && (
                  <div className="p-2.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>
                      {engineMode === "live-ws"
                        ? "Full-Duplex WebSocket Audio Active"
                        : "DestiX Neural Turn Engine Active"}
                    </span>
                  </div>
                )}
                <div ref={transcriptEndRef} />
              </div>

              {/* Optional Text Fallback Input During Active Session (great when testing without mic) */}
              {isConnected && (
                <form onSubmit={handleSendQuickText} className="mt-4 flex items-center gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Or type a message to hear voice reply..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[#1C1917] border border-[#2D2824] text-xs text-[#F6EFE2] placeholder-[#888277] focus:outline-none focus:border-[#B88746]"
                  />
                  <button
                    type="submit"
                    disabled={isSendingTurn || !chatInput.trim()}
                    className="p-2 rounded-xl bg-[#B88746] text-[#0C0A09] hover:bg-[#D4A373] disabled:opacity-40 cursor-pointer"
                    aria-label="Send message to voice agent"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-[#2D2824]">
              <button
                onClick={() => onOpenBooking?.()}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#B88746] to-[#D4A373] text-[#0C0A09] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-102 active:scale-98 transition-all cursor-pointer"
              >
                <span>Build &amp; Deploy Your Own Agent</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Enterprise Carrier Infrastructure Telemetry Banner */}
        <div className="mt-8 p-4 rounded-2xl bg-[#131210] border border-[#2D2824] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#888277]">
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#B88746] shrink-0" />
            <span>
              Direct Carrier Telephony:{" "}
              <strong className="text-[#F6EFE2]">
                Tata Tele, Airtel PRI &amp; Twilio Elastic SIP
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>DestiX Sovereign Audio</span>
            <span>•</span>
            <span>Neural Voice Core</span>
            <span>•</span>
            <span className="text-emerald-400">
              {latencyMetrics.avgTurnTtfaMs !== null
                ? `Measured Avg TTFA: ${latencyMetrics.avgTurnTtfaMs}ms`
                : "435ms P50 latency"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default VoiceDemoConsole;
