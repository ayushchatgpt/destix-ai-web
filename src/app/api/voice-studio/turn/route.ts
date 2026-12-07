import { NextResponse } from "next/server";
import { getLanguageDirective, getStudioAgent } from "@/lib/voiceStudioAgents";
import { VoiceLanguage } from "@/types/dograh";

export const runtime = "edge";

interface TurnMessage {
  role: "user" | "assistant";
  content: string;
}

const turnHits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TURNS_PER_WINDOW = 40;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (turnHits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_TURNS_PER_WINDOW) return true;
  recent.push(now);
  turnHits.set(ip, recent);
  return false;
}

async function generateReplyText(
  systemPrompt: string,
  history: TurnMessage[],
  userMessage: string
): Promise<{ text: string; llmProvider: string }> {
  const sarvamKey = process.env.SARVAM_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (sarvamKey) {
    try {
      const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": sarvamKey,
        },
        body: JSON.stringify({
          model: "sarvam-105b-conversations",
          messages: [
            { role: "system", content: systemPrompt },
            ...history.slice(-6),
            { role: "user", content: userMessage },
          ],
          max_tokens: 90,
          temperature: 0.6,
        }),
        signal: AbortSignal.timeout(4500),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) return { text, llmProvider: "destix-sovereign-core" };
      }
    } catch (e) {
      console.warn("Sarvam chat error:", e);
    }
  }

  if (geminiKey) {
    try {
      const promptText = [
        `System: ${systemPrompt}`,
        ...history
          .slice(-6)
          .map((m) => `${m.role === "user" ? "Caller" : "Agent"}: ${m.content}`),
        `Caller: ${userMessage}`,
        "Agent:",
      ].join("\n");

      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: { maxOutputTokens: 90, temperature: 0.6 },
          }),
          signal: AbortSignal.timeout(4500),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { text, llmProvider: "destix-adaptive-core" };
      }
    } catch (e) {
      console.warn("Gemini fallback chat error:", e);
    }
  }

  return {
    text: "I have noted your requirements. Would you like me to dispatch an instant briefing to your WhatsApp or reserve a private consultation slot?",
    llmProvider: "static-safe",
  };
}

async function synthesizeVoice(
  text: string,
  speaker: string,
  language: VoiceLanguage,
  geminiVoice: string
): Promise<{ audioBase64?: string; mimeType?: string; ttsProvider: string }> {
  const sarvamKey = process.env.SARVAM_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  // Use Sarvam Bulbul v4 Flash for English & Hindi (Arabic uses Gemini native multi-lingual TTS)
  if (sarvamKey && language !== "ar") {
    try {
      const targetLanguageCode = language === "hi" ? "hi-IN" : "en-IN";
      const res = await fetch("https://api.sarvam.ai/text-to-speech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-subscription-key": sarvamKey,
        },
        body: JSON.stringify({
          text: text.slice(0, 480),
          target_language_code: targetLanguageCode,
          model: "bulbul:v4-flash",
          speaker,
          output_audio_codec: "mp3",
        }),
        signal: AbortSignal.timeout(4500),
      });
      if (res.ok) {
        const data = await res.json();
        const b64 = data?.audios?.[0];
        if (b64) {
          return {
            audioBase64: b64,
            mimeType: "audio/mpeg",
            ttsProvider: "DestiX Neural Voice",
          };
        }
      }
    } catch (e) {
      console.warn("Sarvam TTS error:", e);
    }
  }

  // Fallback to Gemini TTS (covers Arabic, quota overflow, or global accent needs)
  if (geminiKey) {
    try {
      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: text.slice(0, 480) }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: geminiVoice || "Aoede" },
                },
              },
            },
          }),
          signal: AbortSignal.timeout(4500),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const inline = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inline?.data) {
          return {
            audioBase64: inline.data,
            mimeType: inline.mimeType || "audio/wav",
            ttsProvider: "DestiX Global Neural Voice",
          };
        }
      }
    } catch (e) {
      console.warn("Gemini TTS error:", e);
    }
  }

  return { ttsProvider: "browser-speech" };
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-visitor";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Hourly turn limit reached for preview session." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const agent = getStudioAgent(body.agentId);
    const language = (body.language as VoiceLanguage) || "en";
    const history: TurnMessage[] = Array.isArray(body.history)
      ? body.history
      : [];

    // Support direct Text-to-Speech synthesis mode too (from the Text to Speech tab)
    if (body.ttsOnly && typeof body.text === "string" && body.text.trim()) {
      const speaker =
        language === "hi" ? agent.sarvamSpeakers.hi : agent.sarvamSpeakers.en;
      const audio = await synthesizeVoice(
        body.text.trim(),
        speaker,
        language,
        agent.geminiVoice
      );
      return NextResponse.json({
        replyText: body.text.trim(),
        ...audio,
      });
    }

    const userMessage =
      typeof body.userMessage === "string" && body.userMessage.trim()
        ? body.userMessage.trim()
        : "Hello, introduce yourself briefly and ask how you can help me today.";

    const systemPrompt = `${agent.systemPrompt} ${getLanguageDirective(
      language
    )}`;

    const { text: replyText, llmProvider } = await generateReplyText(
      systemPrompt,
      history,
      userMessage
    );

    const speaker =
      language === "hi" ? agent.sarvamSpeakers.hi : agent.sarvamSpeakers.en;
    const audio = await synthesizeVoice(
      replyText,
      speaker,
      language,
      agent.geminiVoice
    );

    return NextResponse.json({
      replyText,
      llmProvider,
      ...audio,
    });
  } catch (error) {
    console.error("/api/voice-studio/turn error:", error);
    return NextResponse.json(
      { error: "Unable to process voice turn" },
      { status: 500 }
    );
  }
}
