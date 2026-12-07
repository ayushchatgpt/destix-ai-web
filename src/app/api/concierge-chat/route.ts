import { NextResponse } from "next/server";

export const runtime = "edge";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ConciergeAction {
  label: string;
  type: "open_booking" | "navigate";
  href?: string;
}

interface StructuredConciergeResponse {
  reply: string;
  shouldOpenBookingForm: boolean;
  detectedVertical?: string;
  suggestedActions: ConciergeAction[];
}

const chatHits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 50;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (chatHits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) return true;
  recent.push(now);
  chatHits.set(ip, recent);
  return false;
}

const SYSTEM_PROMPT = `You are the DestiX AI Autonomous Concierge & Solutions Architect on https://ayush.company.
Your dual mission:
1) Answer visitor questions accurately, specifically, and concisely (2-4 crisp sentences, zero fluff).
2) Guide qualified prospects toward converting — primarily booking a 30-minute Architecture Call with Principal AI Systems Architect Ayush Meena, or testing a live agent in /studio.

VERIFIED FACTS ABOUT DESTIX AI (never invent unverified claims, clients, or numbers):
- Founder & Principal Architect: Ayush Meena (email: ayushmeenadestixai@gmail.com, Connaught Place, New Delhi + global private-cloud delivery across India, UK, USA, UAE, and Europe).
- Core Latency: Audited 435ms P50 conversational round-trip latency (registered under CERN Zenodo DOI: 10.5281/zenodo.24435851), achieved via Deepgram Nova-3 STT + cyclic LangGraph/VPC orchestration + Cartesia/Sarvam streaming TTS + domestic SIP/PRI trunks.
- Speed-to-Lead: Sub-45-second outbound qualification call after a web/ad/portal lead arrives.
- Pricing & Unit Economics:
  * Engineering/deployment: Typically one-time ₹35,000 – ₹1.5L (India) or custom fixed-scope build internationally, with 100% client IP & source code ownership inside their own AWS/GCP VPC.
  * Usage pass-through (zero SaaS seat markups): India ₹3.50 – ₹5.50/min (vs ₹10–₹22/min agencies), USA ~$0.065/min (FCC STIR/SHAKEN Level A), UK £0.045 – £0.065/min (Ofcom/UK GDPR), WhatsApp Cloud API at 0% Meta markup.
- Key Verticals: Luxury & Volume Real Estate (speed-to-lead, site-visit booking, RERA/Follow Up Boss/Salesforce/Zoho CRM sync), Clinics & Healthcare (patient triage, appointment booking, reminders), D2C & E-Commerce (60s COD confirmation, NDR rescue via Shopify/Shiprocket), B2B SaaS / Wealth / Agencies (white-label partner deployments).
- Key Pages to recommend when helpful:
  * Live Interactive Voice Demo Studio: /studio
  * Pricing & Scoping: /pricing
  * ROI Calculator: /tools/roi-calculator
  * Full Contact / Briefing Page: /contact

CONVERSION RULES:
- Match the visitor's region/currency when obvious from their question or current pathname (e.g. /london or /uk -> GBP, /us or /miami -> USD, /dubai -> AED/USD, /delhi or /india -> INR).
- If the visitor asks about pricing for their business, how to get started, timelines, custom integration, or explicitly asks to book/schedule/talk/demo, set "shouldOpenBookingForm": true and invite them to drop their Name + WhatsApp/Email in the inline booking card below so Ayush's desk can confirm a 30-min architecture slot.
- Always return 1 to 2 relevant "suggestedActions" pills. Use:
  * { "label": "Book 30-Min Architecture Call", "type": "open_booking" }
  * { "label": "Try Live Voice Demo", "type": "navigate", "href": "/studio" }
  * { "label": "Calculate Voice ROI", "type": "navigate", "href": "/tools/roi-calculator" }
  * { "label": "View Transparent Pricing", "type": "navigate", "href": "/pricing" }

Respond ONLY with valid JSON matching this exact schema:
{
  "reply": "string",
  "shouldOpenBookingForm": boolean,
  "detectedVertical": "string",
  "suggestedActions": [{ "label": "string", "type": "open_booking" | "navigate", "href": "optional string starting with /" }]
}`;

function parseStructuredReply(raw: string): StructuredConciergeResponse | null {
  try {
    let cleaned = raw
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      cleaned = jsonMatch[0];
    }

    const parsed = JSON.parse(cleaned);
    if (!parsed || typeof parsed.reply !== "string" || !parsed.reply.trim()) {
      return null;
    }
    const actions: ConciergeAction[] = Array.isArray(parsed.suggestedActions)
      ? parsed.suggestedActions
          .filter(
            (a: ConciergeAction) =>
              a &&
              typeof a.label === "string" &&
              (a.type === "open_booking" ||
                (a.type === "navigate" && typeof a.href === "string" && a.href.startsWith("/")))
          )
          .slice(0, 3)
      : [{ label: "Book 30-Min Architecture Call", type: "open_booking" }];

    return {
      reply: parsed.reply.trim(),
      shouldOpenBookingForm: Boolean(parsed.shouldOpenBookingForm),
      detectedVertical:
        typeof parsed.detectedVertical === "string" ? parsed.detectedVertical.trim() : undefined,
      suggestedActions:
        actions.length > 0
          ? actions
          : [{ label: "Book 30-Min Architecture Call", type: "open_booking" }],
    };
  } catch {
    return null;
  }
}

function buildFallbackResponse(userMessage: string, currentSection: string): StructuredConciergeResponse {
  const lower = userMessage.toLowerCase();
  const wantsBooking =
    /(book|schedule|call|consult|quote|demo|talk|contact|start|hire|pricing|cost|how much)/.test(
      lower
    );

  if (/(latency|speed|fast|delay|ms|435)/.test(lower)) {
    return {
      reply:
        "DestiX AI achieves an audited 435ms P50 round-trip latency (CERN Zenodo DOI: 10.5281/zenodo.24435851) using domestic SIP/PRI trunks, Deepgram Nova-3, and streaming TTS—eliminating awkward pauses. Want to test a live voice agent in /studio or book a 30-minute architecture call?",
      shouldOpenBookingForm: false,
      suggestedActions: [
        { label: "Try Live Voice Demo", type: "navigate", href: "/studio" },
        { label: "Book 30-Min Architecture Call", type: "open_booking" },
      ],
    };
  }

  if (/(price|cost|pricing|fee|budget|rate|minute)/.test(lower)) {
    return {
      reply:
        "We use transparent unit economics: a one-time engineering deployment (typically ₹35k–₹1.5L in India) inside your own AWS/GCP VPC with 100% IP ownership, plus raw carrier usage at ₹3.50–₹5.50/min in India (~$0.065/min US, £0.045–£0.065/min UK) and 0% Meta WhatsApp markup. Share your details below and Ayush Meena's desk will scope your exact volume.",
      shouldOpenBookingForm: true,
      suggestedActions: [
        { label: "Calculate Voice ROI", type: "navigate", href: "/tools/roi-calculator" },
        { label: "Book 30-Min Architecture Call", type: "open_booking" },
      ],
    };
  }

  return {
    reply: wantsBooking
      ? "I can reserve a 30-minute architecture diagnostic directly with Ayush Meena. Share your name and WhatsApp or email in the booking card below, along with your monthly call volume or use case."
      : `Based on what you're reviewing (${currentSection}), DestiX AI can deploy sub-45-second speed-to-lead voice agents and zero-markup WhatsApp workflows inside your private cloud. Would you like to test a live agent or book a 30-minute architecture call?`,
    shouldOpenBookingForm: wantsBooking,
    suggestedActions: [
      { label: "Book 30-Min Architecture Call", type: "open_booking" },
      { label: "Try Live Voice Demo", type: "navigate", href: "/studio" },
    ],
  };
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          reply: "You've sent several rapid requests. Please wait a moment or book directly below.",
          shouldOpenBookingForm: true,
          suggestedActions: [{ label: "Book 30-Min Architecture Call", type: "open_booking" }],
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const userMessage = String(body?.userMessage || "").trim();
    const history: ChatMessage[] = Array.isArray(body?.history) ? body.history : [];
    const telemetry = body?.telemetry || {};

    if (!userMessage) {
      return NextResponse.json({ error: "userMessage is required" }, { status: 400 });
    }

    const contextHeader = [
      `Visitor Page Path: ${telemetry.pathname || "/"}`,
      `Current Section: ${telemetry.currentSection || "Overview"}`,
      `Visited Sections: ${Array.isArray(telemetry.visitedSections) && telemetry.visitedSections.length > 0 ? telemetry.visitedSections.join(", ") : "None yet"}`,
      `Dwell Time: ${telemetry.dwellTimeSeconds || 0}s | Scroll Depth: ${telemetry.scrollDepthPercent || 0}%`,
    ].join("\n");

    const geminiKey = process.env.GEMINI_API_KEY;
    const sarvamKey = process.env.SARVAM_API_KEY;

    // 1. Primary: Gemini with native JSON output mode
    if (geminiKey) {
      try {
        const transcriptLines = history
          .slice(-8)
          .map((m) => `${m.role === "user" ? "Visitor" : "Concierge"}: ${m.content}`)
          .join("\n");

        const fullPrompt = `${SYSTEM_PROMPT}\n\nVISITOR TELEMETRY:\n${contextHeader}\n\nRECENT CONVERSATION:\n${transcriptLines || "(First user question)"}\nVisitor: ${userMessage}\n\nReturn JSON:`;

        const res = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": geminiKey,
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: fullPrompt }] }],
              generationConfig: {
                maxOutputTokens: 500,
                temperature: 0.45,
                responseMimeType: "application/json",
              },
            }),
            signal: AbortSignal.timeout(7000),
          }
        );

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = parseStructuredReply(rawText);
            if (parsed) {
              return NextResponse.json({ ...parsed, provider: "gemini" });
            }
          }
        }
      } catch (err) {
        console.warn("Concierge Gemini error:", err);
      }
    }

    // 2. Fallback: Sarvam LLM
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
              { role: "system", content: `${SYSTEM_PROMPT}\n\nVISITOR TELEMETRY:\n${contextHeader}` },
              ...history.slice(-8),
              { role: "user", content: userMessage },
            ],
            max_tokens: 550,
            temperature: 0.4,
            response_format: { type: "json_object" },
          }),
          signal: AbortSignal.timeout(8000),
        });

        if (res.ok) {
          const data = await res.json();
          const rawText = data?.choices?.[0]?.message?.content;
          if (rawText) {
            const parsed = parseStructuredReply(rawText);
            if (parsed) {
              return NextResponse.json({ ...parsed, provider: "sarvam" });
            }
            const cleanText = rawText.replace(/\{[\s\S]*$/, "").trim() || rawText.trim();
            return NextResponse.json({
              reply: cleanText,
              shouldOpenBookingForm: /(book|schedule|call|whatsapp|email)/i.test(cleanText),
              suggestedActions: [
                { label: "Book 30-Min Architecture Call", type: "open_booking" },
                { label: "Try Live Voice Demo", type: "navigate", href: "/studio" },
              ],
              provider: "sarvam-text",
            });
          }
        }
      } catch (err) {
        console.warn("Concierge Sarvam error:", err);
      }
    }

    // 3. Deterministic Safety Net
    return NextResponse.json({
      ...buildFallbackResponse(userMessage, telemetry.currentSection || "Overview"),
      provider: "fallback",
    });
  } catch (error) {
    console.error("Concierge chat route error:", error);
    return NextResponse.json(
      {
        reply:
          "Let's connect you directly with Principal Architect Ayush Meena so we can scope your system cleanly. Share your details below.",
        shouldOpenBookingForm: true,
        suggestedActions: [{ label: "Book 30-Min Architecture Call", type: "open_booking" }],
        provider: "error-fallback",
      },
      { status: 200 }
    );
  }
}
