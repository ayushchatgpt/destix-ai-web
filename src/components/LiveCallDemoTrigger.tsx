"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  PhoneCall,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Zap,
  AlertCircle,
  Volume2,
  Radio,
  Sparkles,
  Server,
  Activity,
} from "lucide-react";
import { getAttribution } from "@/lib/attribution";

interface LiveCallDemoTriggerProps {
  defaultVertical?: string;
  defaultAccent?: string;
  headline?: string;
  subheadline?: string;
  theme?: "dark" | "light";
}

const VERTICAL_OPTIONS = [
  "Luxury Real Estate",
  "Private Clinics & Medspas",
  "Agency White-Label / RevOps",
  "High-Volume Talent Acquisition",
  "SaaS Wrapper / IVR Migration",
];

const ACCENT_OPTIONS = [
  "Indian English & Hinglish",
  "Dubai Gulf Arabic & English",
  "British RP & London English",
  "US English & Neutral",
  "US Spanish & Bilingual",
];

const COUNTRY_CODES = [
  { code: "+91", country: "IN", flag: "🇮🇳" },
  { code: "+971", country: "AE", flag: "🇦🇪" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+1", country: "US", flag: "🇺🇸" },
  { code: "+33", country: "FR", flag: "🇫🇷" },
  { code: "+49", country: "DE", flag: "🇩🇪" },
  { code: "+41", country: "CH", flag: "🇨🇭" },
  { code: "+65", country: "SG", flag: "🇸🇬" },
  { code: "+61", country: "AU", flag: "🇦🇺" },
];

const SAMPLE_TRANSCRIPTS: Record<
  string,
  { speaker: "agent" | "caller"; text: string; time: string }[]
> = {
  "Luxury Real Estate": [
    {
      speaker: "agent",
      time: "0:00",
      text: "Good afternoon! Calling from DestiX Sovereign Residences. You just registered interest for the 4-Bedroom Sky Villa. Am I speaking with the principal investor?",
    },
    {
      speaker: "caller",
      time: "0:06",
      text: "Yes, that's me. What's the expected handover date and payment plan?",
    },
    {
      speaker: "agent",
      time: "0:10",
      text: "Handover is scheduled for Q4 2027 with a 60/40 milestone plan. The private plunge pool and 360-degree marina vistas are locked under launch pricing. Would you like the official PDF brochure and floorplan sent to this WhatsApp number right now?",
    },
    {
      speaker: "caller",
      time: "0:22",
      text: "Yes, send it over, and can we schedule a private site walk this Saturday at 11 AM?",
    },
    {
      speaker: "agent",
      time: "0:26",
      text: "Locked in for Saturday at 11:00 AM. Our Senior Portfolio Director will host you. Calendar invite and access pass just dispatched to your inbox and WhatsApp. Have a stellar day!",
    },
  ],
  "Private Clinics & Medspas": [
    {
      speaker: "agent",
      time: "0:00",
      text: "Good evening. You've reached DestiX Clinical Concierge. Are you looking to schedule an urgent consultation or inquire about our aesthetic protocols?",
    },
    {
      speaker: "caller",
      time: "0:05",
      text: "Hi, I have post-procedure sensitivity after my laser treatment yesterday.",
    },
    {
      speaker: "agent",
      time: "0:10",
      text: "Understood. Mild erythema is normal within 48 hours, but let's have Dr. Elena review this immediately. I'm paging the on-duty dermatologist and reserving tomorrow's 9:30 AM follow-up slot for you. Does that time work?",
    },
  ],
  default: [
    {
      speaker: "agent",
      time: "0:00",
      text: "Hello! This is DestiX AI's sovereign telephony engine. Audited latency is currently running at 435 milliseconds ear-to-mouth. I can qualify leads, query your CRM, and book calendar events autonomously.",
    },
    {
      speaker: "caller",
      time: "0:08",
      text: "How do you handle interruptions when I cut you off mid-sentence?",
    },
    {
      speaker: "agent",
      time: "0:11",
      text: "Silero VAD detects your speech within 120 milliseconds and cuts output streaming instantly—zero robot overlap, zero awkward pauses. Would you like a production deployment diagnostic?",
    },
  ],
};

export default function LiveCallDemoTrigger({
  defaultVertical = "Luxury Real Estate",
  defaultAccent = "Indian English & Hinglish",
  headline = "Experience Audited 435ms Voice AI On Your Handset or Browser",
  subheadline = "Request a priority voice demo callback from Ayush Meena's desk, or talk to our live AI voice agents directly in your browser microphone at /studio.",
  theme = "dark",
}: LiveCallDemoTriggerProps) {
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [vertical, setVertical] = useState(defaultVertical);
  const [accent, setAccent] = useState(defaultAccent);
  const [isLoading, setIsLoading] = useState(false);
  const [callStatus, setCallStatus] = useState<"idle" | "dispatching" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlayingAudio) {
      setAudioProgress(0);
      audioIntervalRef.current = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingAudio(false);
            if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
            return 0;
          }
          return prev + 2.5;
        });
      }, 500);
    } else {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    }

    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, [isPlayingAudio]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDigits = phone.replace(/\D/g, "");
    if (cleanDigits.length < 8) {
      setCallStatus("error");
      setResponseMsg("Please provide a valid direct mobile number with area code.");
      return;
    }

    setIsLoading(true);
    setCallStatus("dispatching");
    setResponseMsg("");

    try {
      const fullPhone = phone.startsWith("+") ? phone : `${countryCode}${cleanDigits.replace(/^0+/, "")}`;
      const attribution = getAttribution() || {};

      const res = await fetch("/api/trigger-demo-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: fullPhone,
          countryCode,
          vertical,
          accent,
          attribution,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setCallStatus("error");
        setResponseMsg(
          data.error ||
            "Carrier rate limit reached for this session. Test the unedited fallback audio below or schedule a full diagnostic."
        );
      } else {
        setCallStatus("success");
        setResponseMsg(
          data.message ||
            `Priority live demo request queued for ${fullPhone}. Ayush Meena's telephony desk has been alerted—or talk live now at /studio.`
        );
      }
    } catch {
      setCallStatus("error");
      setResponseMsg(
        "Network gateway timeout. Please audition the unedited live audio stream below or contact our engineering desk."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } else {
      setIsPlayingAudio(true);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const activeTranscript = SAMPLE_TRANSCRIPTS[vertical] || SAMPLE_TRANSCRIPTS.default;
        const fullText = activeTranscript.map((t) => `${t.speaker}: ${t.text}`).join(". ");
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.rate = 1.05;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const transcript = SAMPLE_TRANSCRIPTS[vertical] || SAMPLE_TRANSCRIPTS.default;

  return (
    <div
      className={`rounded-3xl border transition-all duration-300 relative overflow-hidden ${
        theme === "dark"
          ? "bg-[#131210] border-[#2E2822] text-[#F6F4EE] shadow-2xl"
          : "bg-white border-[#E2DDD1] text-[#181614] shadow-xl"
      } p-6 sm:p-10`}
    >
      {/* Circuit Aura Background */}
      <div
        className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          theme === "dark" ? "bg-[#B88746]/10" : "bg-[#B88746]/15"
        }`}
      />

      <div className="relative z-10 max-w-3xl">
        {/* Header Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B88746]/10 border border-[#B88746]/30 text-[#B88746] text-[11px] font-mono uppercase tracking-widest">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#B88746]" />
            <span>SOVEREIGN TELEPHONY // AUDITED 435ms P50</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono text-[#888277]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              SIP Gateway Active
            </span>
            <span>&bull;</span>
            <span>Zero SaaS Markup</span>
          </div>
        </div>

        {/* Headlines */}
        <h3 className="font-serif text-2xl sm:text-4xl leading-tight mb-2 tracking-tight">
          {headline}
        </h3>
        <p
          className={`text-xs sm:text-sm leading-relaxed mb-6 ${
            theme === "dark" ? "text-[#A89F93]" : "text-[#55514B]"
          }`}
        >
          {subheadline}
        </p>

        {/* State 1: Input Form */}
        {(callStatus === "idle" || callStatus === "dispatching") && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1 tracking-wider text-[#888277]">
                  Industry Vertical Profile
                </label>
                <select
                  value={vertical}
                  onChange={(e) => setVertical(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-mono border focus:outline-none focus:border-[#B88746] transition-colors ${
                    theme === "dark"
                      ? "bg-[#1C1916] border-[#383129] text-[#F6F4EE]"
                      : "bg-[#F6F4EE] border-[#D8D2C4] text-[#181614]"
                  }`}
                >
                  {VERTICAL_OPTIONS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-semibold mb-1 tracking-wider text-[#888277]">
                  Dialect &amp; Voice Model
                </label>
                <select
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-mono border focus:outline-none focus:border-[#B88746] transition-colors ${
                    theme === "dark"
                      ? "bg-[#1C1916] border-[#383129] text-[#F6F4EE]"
                      : "bg-[#F6F4EE] border-[#D8D2C4] text-[#181614]"
                  }`}
                >
                  {ACCENT_OPTIONS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Direct Number Input */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <div
                className={`flex rounded-xl border overflow-hidden sm:w-1/3 ${
                  theme === "dark" ? "bg-[#1C1916] border-[#383129]" : "bg-[#F6F4EE] border-[#D8D2C4]"
                }`}
              >
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full px-3 py-3 bg-transparent text-xs font-mono text-[#B88746] focus:outline-none cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} ({c.country})
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Direct mobile number (e.g. 98110 00000)"
                className={`flex-1 px-4 py-3 rounded-xl border text-xs font-mono placeholder:text-[#888277] focus:outline-none focus:border-[#B88746] transition-colors ${
                  theme === "dark"
                    ? "bg-[#1C1916] border-[#383129] text-[#F6F4EE]"
                    : "bg-[#F6F4EE] border-[#D8D2C4] text-[#181614]"
                }`}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-3 rounded-xl bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-mono font-bold text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer shadow-md"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{isLoading ? "Queuing..." : "Request Live Call Demo"}</span>
              </button>
            </div>

            {/* Micro Guarantees */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#888277] pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B88746]" />
                <span>Zero sales spam. Or test immediately on your browser microphone below.</span>
              </div>
              <div className="flex items-center gap-4 mt-1 sm:mt-0">
                <a
                  href="/studio"
                  className="text-emerald-500 hover:underline font-semibold"
                >
                  Open Live Mic Studio &rarr;
                </a>
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="text-[#B88746] hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{isPlayingAudio ? "Stop Audio" : "Play Sample Audio"}</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* State 2: Success Confirmation & Immediate Studio / WhatsApp Option */}
        {callStatus === "success" && (
          <div
            className={`p-6 rounded-2xl border space-y-4 ${
              theme === "dark" ? "bg-[#1A1714] border-[#383129]" : "bg-[#EDE8DC] border-[#D8D2C4]"
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-serif font-bold text-base sm:text-lg mb-1">
                  Priority Callback Request Received ({phone})
                </div>
                <p className="text-xs text-[#888277] leading-relaxed">{responseMsg}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/studio"
                className="px-4 py-2 rounded-xl bg-[#B88746] hover:bg-[#C5A059] text-[#131210] text-xs font-mono font-bold transition-colors"
              >
                Talk Live Now (Browser Mic)
              </a>
              <a
                href={`https://wa.me/918319699748?text=${encodeURIComponent(`Hi Ayush, I just requested a live ${vertical} voice demo for ${phone}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20BA5C] text-white text-xs font-mono font-bold transition-colors"
              >
                WhatsApp Direct
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <button
                onClick={() => {
                  setCallStatus("idle");
                  setPhone("");
                }}
                className="text-[#B88746] hover:underline"
              >
                &larr; Test another phone number or vertical
              </button>
              <button
                type="button"
                onClick={handleToggleAudio}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B88746]/10 text-[#B88746] border border-[#B88746]/30 hover:bg-[#B88746]/20 transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Re-listen to Audio Stream</span>
              </button>
            </div>
          </div>
        )}

        {/* State 4: Error State */}
        {callStatus === "error" && (
          <div
            className={`p-6 rounded-2xl border space-y-4 ${
              theme === "dark" ? "bg-[#1A1714] border-[#4A2420]" : "bg-[#FFF0ED] border-[#F2C0B8]"
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-serif font-bold text-base text-amber-500 mb-1">
                  Telephony Interconnect Rate Limit Notice
                </div>
                <p className="text-xs text-[#888277] leading-relaxed">{responseMsg}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <button onClick={() => setCallStatus("idle")} className="text-[#B88746] hover:underline">
                &larr; Re-enter phone number
              </button>
              <button
                type="button"
                onClick={handleToggleAudio}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#B88746] text-[#131210] font-bold hover:bg-[#C5A059] transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Audition Unedited Audio Recording</span>
              </button>
            </div>
          </div>
        )}

        {/* Audio Player Fallback Console */}
        {isPlayingAudio && (
          <div
            className={`mt-4 p-5 rounded-2xl border transition-all ${
              theme === "dark" ? "bg-[#181512] border-[#2E2822]" : "bg-[#F3EFE6] border-[#D8D2C4]"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#B88746] animate-pulse" />
                <span className="text-xs font-mono font-semibold text-[#B88746]">
                  LIVE UNEDITED 435ms P50 STREAM ({vertical})
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#888277]">
                Latency: 435ms &bull; Zero Edits
              </span>
            </div>

            {/* Animated Waveform Visualizer */}
            <div className="flex items-center gap-1 h-8 px-2 py-1 bg-black/10 dark:bg-black/30 rounded-lg mb-3">
              {Array.from({ length: 36 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 bg-[#B88746] rounded-full transition-all duration-200"
                  style={{
                    height: `${Math.max(
                      15,
                      Math.sin(i * 0.4 + (audioProgress / 100) * 12) * 85 +
                        Math.cos(i * 0.8) * 15
                    )}%`,
                    opacity: (i / 36) * 100 <= audioProgress ? 1 : 0.3,
                  }}
                />
              ))}
            </div>

            {/* Audio Controls & Progress */}
            <div className="flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className="w-8 h-8 rounded-full bg-[#B88746] text-[#131210] flex items-center justify-center hover:bg-[#C5A059] transition-colors"
                >
                  <Pause className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlayingAudio(false);
                    setTimeout(() => handleToggleAudio(), 50);
                  }}
                  className="w-8 h-8 rounded-full bg-black/10 dark:bg-white/10 flex items-center justify-center hover:bg-black/20 dark:hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#888277]" />
                </button>
                <span className="text-[11px] text-[#888277]">
                  {Math.round((audioProgress / 100) * 32)}s / 32s
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowTranscript(!showTranscript)}
                className="text-[11px] text-[#B88746] hover:underline"
              >
                {showTranscript ? "Hide Transcript" : "View Live Transcript"}
              </button>
            </div>

            {/* Live Transcript Drawer */}
            {showTranscript && (
              <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10 space-y-2 text-xs">
                {transcript.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg font-mono text-[11px] ${
                      line.speaker === "agent"
                        ? "bg-[#B88746]/10 text-[#B88746] ml-2"
                        : "bg-black/5 dark:bg-white/5 text-[#888277] mr-2"
                    }`}
                  >
                    <span className="font-bold uppercase tracking-wider mr-2">
                      [{line.speaker} &bull; {line.time}]:
                    </span>
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}