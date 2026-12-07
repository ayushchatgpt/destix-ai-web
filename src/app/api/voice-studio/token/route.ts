import { NextResponse } from "next/server";
import { getLanguageDirective, getStudioAgent } from "@/lib/voiceStudioAgents";
import { VoiceLanguage } from "@/types/dograh";

export const runtime = "edge";

// Lightweight per-IP rate limiting to protect free-tier quota from abuse
const tokenHits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TOKENS_PER_WINDOW = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (tokenHits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_TOKENS_PER_WINDOW) {
    return true;
  }
  recent.push(now);
  tokenHits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-visitor";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error: "Demo rate limit reached briefly. Falling back cleanly.",
          fallbackOnly: true,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const agent = getStudioAgent(body.agentId);
    const language = (body.language as VoiceLanguage) || "en";

    const systemInstruction = `${agent.systemPrompt} ${getLanguageDirective(
      language
    )}`;

    const geminiKey = process.env.GEMINI_API_KEY;
    const sarvamReady = Boolean(process.env.SARVAM_API_KEY);

    if (!geminiKey) {
      return NextResponse.json({
        mode: "fallback",
        agentId: agent.id,
        agentName: agent.agentName,
        voiceName: agent.geminiVoice,
        systemInstruction,
        sarvamReady,
      });
    }

    // Mint a single-use short-lived ephemeral token so the API key never leaves the server
    const nowMs = Date.now();
    const newSessionExpireTime = new Date(nowMs + 5 * 60 * 1000).toISOString();
    const expireTime = new Date(nowMs + 15 * 60 * 1000).toISOString();

    const tokenRes = await fetch(
      "https://generativelanguage.googleapis.com/v1alpha/auth_tokens",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiKey,
        },
        body: JSON.stringify({
          uses: 1,
          newSessionExpireTime,
          expireTime,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(4500),
      }
    );

    if (!tokenRes.ok) {
      const errText = await tokenRes.text().catch(() => "");
      console.warn(
        "Gemini ephemeral token failed:",
        tokenRes.status,
        errText.slice(0, 200)
      );
      return NextResponse.json({
        mode: "fallback",
        agentId: agent.id,
        agentName: agent.agentName,
        voiceName: agent.geminiVoice,
        systemInstruction,
        sarvamReady,
      });
    }

    const tokenJson = (await tokenRes.json()) as { name?: string };
    if (!tokenJson.name) {
      return NextResponse.json({
        mode: "fallback",
        agentId: agent.id,
        agentName: agent.agentName,
        voiceName: agent.geminiVoice,
        systemInstruction,
        sarvamReady,
      });
    }

    const encodedToken = encodeURIComponent(tokenJson.name);
    const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token=${encodedToken}`;

    return NextResponse.json({
      mode: "live",
      wsUrl,
      model: "models/gemini-3.1-flash-live-preview",
      fallbackModel: "models/gemini-2.5-flash-native-audio-latest",
      agentId: agent.id,
      agentName: agent.agentName,
      voiceName: agent.geminiVoice,
      systemInstruction,
      sarvamReady,
    });
  } catch (error) {
    console.error("/api/voice-studio/token error:", error);
    return NextResponse.json(
      { error: "Unable to initialize live session", mode: "fallback" },
      { status: 500 }
    );
  }
}
