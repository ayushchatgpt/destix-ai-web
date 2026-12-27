"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  MessageSquare,
  X,
  Send,
  Volume2,
  VolumeX,
  Minimize2,
  ArrowUpRight,
  ShieldCheck,
  Eye,
  Activity,
  Calendar,
} from "lucide-react";

interface ConciergeAction {
  label: string;
  type: "open_booking" | "navigate";
  href?: string;
}

interface Message {
  id: string;
  sender: "agent" | "user" | "system";
  text: string;
  timestamp: string;
  actions?: ConciergeAction[];
}

let messageSeq = 0;
function nextMessageId(prefix: string): string {
  messageSeq += 1;
  return `${prefix}-${Date.now()}-${messageSeq}`;
}

export function InteractiveConcierge() {
  const pathname = usePathname();
  const isHiddenRoute = pathname?.startsWith("/call") || pathname === "/connect";

  const [isOpen, setIsOpen] = useState(false);
  const [dismissedPrompt, setDismissedPrompt] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(true);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Telemetry & Visitor Activity State
  const [dwellTime, setDwellTime] = useState(0);
  const [currentSection, setCurrentSection] = useState<string>("Hero // Overview");
  const [visitedSections, setVisitedSections] = useState<string[]>([]);
  const [scrollDepth, setScrollDepth] = useState<number>(0);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [contactInfo, setContactInfo] = useState({
    name: "",
    contact: "",
    vertical: "",
    timeWindow: "ASAP Today (Priority)",
  });

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-0",
      sender: "agent",
      text: "Good day. I am the DestiX AI Solutions Architect. Ask me anything about our 435ms voice agents, pricing, CRM integrations, or scope a 30-minute call directly with Ayush Meena.",
      timestamp: "Live",
      actions: [
        { label: "Book 30-Min Architecture Call", type: "open_booking" },
        { label: "Try Live Voice Demo", type: "navigate", href: "/studio" },
      ],
    },
  ]);

  // 1. Session Dwell Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setDwellTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Active Section & Scroll Observer
  useEffect(() => {
    const sectionIds = [
      { id: "works", label: "Selected Works (Live Proof)" },
      { id: "how-we-build", label: "How We Build (6 Pillars)" },
      { id: "playbooks", label: "Vertical Playbooks" },
      { id: "voice-console", label: "Voice Telephony Console" },
      { id: "scoping", label: "Volume Scoping Model" },
      { id: "leadership", label: "Principal Dossier (Ayush Meena)" },
      { id: "faq", label: "Engineering FAQ" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sectionIds.find((s) => s.id === entry.target.id);
            if (found) {
              setCurrentSection(found.label);
              setVisitedSections((prev) =>
                prev.includes(found.label) ? prev : [...prev, found.label]
              );
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    sectionIds.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const depth = Math.round((window.scrollY / totalHeight) * 100);
        setScrollDepth((prev) => Math.max(prev, depth));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Discreet desktop-only contextual trigger ONLY after meaningful scrolling (never blocks hero fold on mobile)
  const showContextualPrompt = !dismissedPrompt && !isOpen && scrollDepth >= 30 && dwellTime >= 15;

  // Scroll chat to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  // Speech synthesis for agent response if unmuted
  const speakText = (text: string) => {
    if (voiceMuted || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 0.98;
    window.speechSynthesis.speak(utterance);
  };

  // Dispatch activity & lead report to studio
  const reportToStudio = async (customLead?: typeof contactInfo, customText?: string) => {
    try {
      const payload = {
        leadData: {
          name: customLead?.name || contactInfo.name || "Anonymous Visitor",
          contact: customLead?.contact || contactInfo.contact || "Not submitted",
          vertical: customLead?.vertical || contactInfo.vertical || currentSection,
          notes: customText || "Concierge Session Telemetry Dispatch",
        },
        telemetry: {
          currentSection,
          visitedSections,
          dwellTimeSeconds: dwellTime,
          scrollDepthPercent: scrollDepth,
          referrer: typeof document !== "undefined" ? document.referrer || "Direct" : "Unknown",
          userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "Unknown",
        },
        transcript: messages.map((m) => ({
          sender: m.sender,
          text: m.text,
          timestamp: m.timestamp,
        })),
      };

      await fetch("/api/concierge-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error("Failed to report telemetry lead:", e);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isTyping) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = {
      id: nextMessageId("u"),
      sender: "user",
      text,
      timestamp: timeStr,
    };

    const historyPayload = messages
      .filter((m) => m.sender === "user" || m.sender === "agent")
      .slice(-8)
      .map((m) => ({
        role: m.sender === "user" ? ("user" as const) : ("assistant" as const),
        content: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/concierge-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: text,
          history: historyPayload,
          telemetry: {
            pathname: pathname || "/",
            currentSection,
            visitedSections,
            dwellTimeSeconds: dwellTime,
            scrollDepthPercent: scrollDepth,
          },
        }),
      });

      const data = await res.json();
      const replyText =
        data?.reply ||
        "Let's scope this cleanly for your business. Share your name and WhatsApp or email below to book a 30-minute architecture call with Ayush Meena.";

      if (data?.detectedVertical && !contactInfo.vertical) {
        setContactInfo((prev) => ({ ...prev, vertical: data.detectedVertical }));
      }
      if (data?.shouldOpenBookingForm && !leadSubmitted) {
        setLeadFormOpen(true);
      }

      const agentMsg: Message = {
        id: nextMessageId("a"),
        sender: "agent",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        actions: Array.isArray(data?.suggestedActions) ? data.suggestedActions : undefined,
      };

      setMessages((prev) => [...prev, agentMsg]);
      speakText(replyText);
    } catch {
      const fallbackReply =
        "I had a brief connection hiccup, but you can book a 30-minute architecture call directly below or test our live voice agents in /studio.";
      setMessages((prev) => [
        ...prev,
        {
          id: nextMessageId("a"),
          sender: "agent",
          text: fallbackReply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actions: [
            { label: "Book 30-Min Architecture Call", type: "open_booking" },
            { label: "Try Live Voice Demo", type: "navigate", href: "/studio" },
          ],
        },
      ]);
      setLeadFormOpen(true);
    } finally {
      setIsTyping(false);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo.contact.trim() || isSubmittingLead) return;

    setIsSubmittingLead(true);
    const contactVal = contactInfo.contact.trim();
    const isEmail = contactVal.includes("@");
    const transcriptSummary = messages
      .map((m) => `[${m.timestamp}] ${m.sender.toUpperCase()}: ${m.text}`)
      .join("\n");

    try {
      await fetch("/api/diagnostic-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactInfo.name.trim() || "Executive Prospect",
          email: isEmail ? contactVal : "Provided via WhatsApp/Phone",
          phone: isEmail ? "Provided via Email" : contactVal,
          company: contactInfo.vertical || "Concierge Qualified",
          selectedService: contactInfo.vertical || `AI Concierge (${currentSection})`,
          selectedWindow: contactInfo.timeWindow,
          notes: `Path: ${pathname || "/"} | Dwell: ${dwellTime}s | Scroll: ${scrollDepth}%\n\nChat Transcript:\n${transcriptSummary}`,
          telemetry: {
            currentSection: `${pathname || "/"} -> ${currentSection}`,
            referrer: typeof document !== "undefined" ? document.referrer || "Direct" : "Unknown",
            userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "Unknown",
          },
        }),
      });

      setLeadSubmitted(true);
      setLeadFormOpen(false);

      const confirmationText = `Booked & dispatched, ${contactInfo.name || "Executive"}. Ayush Meena's desk has received your ${contactInfo.timeWindow} request along with your chat context. Expect confirmation shortly.`;
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: "system",
          text: confirmationText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actions: [{ label: "Test Live Voice Demo While You Wait", type: "navigate", href: "/studio" }],
        },
      ]);
      speakText("Thank you. Your briefing has been dispatched directly to the studio principal.");
    } catch {
      await reportToStudio(contactInfo, "Concierge Booking Fallback Dispatch");
      setLeadSubmitted(true);
      setLeadFormOpen(false);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const isHomeRoute = pathname === "/";

  if (isHiddenRoute) {
    return null;
  }

  return (
    <>
      {/* Discreet Passive Floating Pill (Bottom Right — Hidden/Compact on mobile so Hero CTAs are never occluded) */}
      {!isOpen && (
        <div
          className={`fixed right-3 sm:right-6 z-50 flex flex-col items-end gap-2.5 ${
            isHomeRoute ? "bottom-3 sm:bottom-16" : "bottom-3 sm:bottom-6"
          }`}
        >
          {/* Contextual Teaser (Desktop only, never overlaps mobile hero buttons) */}
          {showContextualPrompt && (
            <div className="hidden md:block max-w-xs p-3.5 rounded-2xl bg-[#131210]/95 backdrop-blur-md border border-[#B88746]/40 text-[#F6EFE2] shadow-2xl text-xs font-['Plus_Jakarta_Sans'] leading-relaxed animate-fade-in relative">
              <button
                onClick={() => setDismissedPrompt(true)}
                className="absolute top-2 right-2 text-[#888277] hover:text-white"
                aria-label="Dismiss"
              >
                <X className="w-3 h-3" />
              </button>
              <div className="flex items-center gap-1.5 text-[10px] font-['JetBrains_Mono'] text-[#B88746] font-semibold uppercase mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-beacon" />
                <span>OBSERVING: {currentSection}</span>
              </div>
              <p className="text-[12px] text-[#D8D2C5]">
                Exploring voice agents or 3D web? Tap to speak with our autonomous systems concierge.
              </p>
            </div>
          )}

          {/* Main Launcher Pills: 1-Tap WhatsApp (inner pages) + Sleek AI Concierge */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {!isHomeRoute && (
              <a
                href="https://wa.me/918319699748?text=Hi%20Ayush%2C%20I%20am%20on%20ayush.company%20and%20want%20to%20deploy%20an%20AI%20voice%20agent%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp with DestiX AI"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-full bg-[#131210]/95 hover:bg-[#1C1A17] backdrop-blur-md border border-emerald-500/45 hover:border-emerald-400 text-[#F6EFE2] shadow-[0_12px_40px_-10px_rgba(24,22,20,0.35)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] sm:text-[11px] font-['JetBrains_Mono'] font-bold tracking-wider uppercase">
                  WhatsApp
                </span>
              </a>
            )}

            <button
              onClick={() => {
                setIsOpen(true);
                setDismissedPrompt(true);
              }}
              data-cursor-text="CONCIERGE"
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#131210]/95 hover:bg-[#1C1A17] backdrop-blur-md border border-[#B88746]/50 hover:border-[#2563EB] text-[#F6EFE2] shadow-[0_12px_36px_-10px_rgba(24,22,20,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              aria-label="Open DestiX Autonomous Concierge"
            >
              <div className="relative flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="flex flex-col text-left">
                <span className="text-[10px] sm:text-[11px] font-['JetBrains_Mono'] font-bold text-[#F6EFE2] tracking-wider uppercase flex items-center gap-1.5">
                  <span>AI Concierge</span>
                </span>
              </div>

              <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#B88746] flex items-center justify-center transition-colors ml-1">
                <MessageSquare className="w-3.5 h-3.5 text-[#F6EFE2]" />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Expanded Luxury Concierge Panel */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-[92vw] sm:w-[410px] max-h-[620px] h-[580px] rounded-3xl overflow-hidden bg-[#131210] border border-[#B88746]/50 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.6)] flex flex-col text-[#F6EFE2] font-sans animate-fade-in">
          {/* Top Architectural Header */}
          <div className="p-4 bg-[#181614] border-b border-[#2A2723] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#23201C] border border-[#B88746]/40 flex items-center justify-center text-[#B88746]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-['Instrument_Serif'] text-lg font-bold text-[#F6EFE2]">
                    DestiX Concierge
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] font-['JetBrains_Mono'] text-[#B88746] tracking-wider uppercase">
                  SYSTEM ARCHITECT // 435MS BRIDGE
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 text-stone-400">
              <button
                onClick={() => setVoiceMuted(!voiceMuted)}
                className={`p-1.5 rounded-lg hover:bg-white/10 transition-colors ${
                  !voiceMuted ? "text-[#B88746]" : "text-stone-400"
                }`}
                title={voiceMuted ? "Enable speech audio" : "Mute speech audio"}
              >
                {voiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-stone-400 hover:text-white transition-colors"
                title="Minimize Concierge"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Activity Observer Strip (Visually communicates that AI sees activity) */}
          <div className="px-4 py-2 bg-[#1C1A17] border-b border-[#2A2723] flex items-center justify-between text-[10px] font-['JetBrains_Mono'] text-[#888277]">
            <div className="flex items-center gap-1.5 truncate max-w-[260px]">
              <Eye className="w-3 h-3 text-[#B88746] shrink-0" />
              <span className="text-stone-400">Active View:</span>
              <span className="text-[#F6EFE2] font-semibold truncate">{currentSection}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0 text-stone-400">
              <Activity className="w-3 h-3 text-emerald-500" />
              <span>{dwellTime}s</span>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs font-['Plus_Jakarta_Sans']">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === "user"
                    ? "items-end"
                    : m.sender === "system"
                    ? "items-center text-center"
                    : "items-start"
                }`}
              >
                {m.sender !== "system" && (
                  <span className="text-[10px] font-['JetBrains_Mono'] text-[#888277] mb-1 px-1">
                    {m.sender === "user" ? "You" : "DestiX Agent"} &bull; {m.timestamp}
                  </span>
                )}

                <div
                  className={`p-3.5 rounded-2xl max-w-[88%] leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#B88746] text-[#131210] font-medium rounded-tr-xs"
                      : m.sender === "system"
                      ? "bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 w-full rounded-2xl"
                      : "bg-[#1C1A17] border border-[#2D2824] text-[#E8E2D7] rounded-tl-xs"
                  }`}
                >
                  {m.text}
                </div>

                {m.actions && m.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {m.actions.map((action, idx) =>
                      action.type === "open_booking" ? (
                        <button
                          key={`${m.id}-act-${idx}`}
                          onClick={() => !leadSubmitted && setLeadFormOpen(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          <Calendar className="w-3 h-3" />
                          <span>{leadSubmitted ? "Call Requested" : action.label}</span>
                        </button>
                      ) : (
                        <Link
                          key={`${m.id}-act-${idx}`}
                          href={action.href || "/studio"}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#23201C] hover:bg-[#2F2A24] border border-[#B88746]/40 text-[#F6EFE2] text-[11px] font-medium transition-colors"
                        >
                          <span>{action.label}</span>
                          <ArrowUpRight className="w-3 h-3 text-[#B88746]" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[#1C1A17] border border-[#2D2824] text-stone-400 text-xs w-20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#B88746] animate-bounce [animation-delay:0.4s]" />
              </div>
            )}

            {/* Quick Prompt Recommendation Chips */}
            <div className="pt-2">
              <div className="text-[10px] font-['JetBrains_Mono'] text-[#888277] uppercase tracking-wider mb-2">
                Suggested Inquiries:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "How fast is your voice latency?",
                  "Estimate our voice ROI",
                  "Dubai Real Estate case study",
                  "Schedule 30-min call with Ayush",
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSendMessage(chip)}
                    className="px-2.5 py-1 rounded-full bg-[#23201C] hover:bg-[#B88746]/20 border border-[#3A332E] hover:border-[#B88746] text-[11px] text-[#D8D2C5] transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Lead Capture Form inside Concierge */}
            {leadFormOpen && !leadSubmitted && (
              <form
                onSubmit={handleLeadSubmit}
                className="p-4 rounded-2xl bg-[#1F1C18] border border-[#B88746]/50 space-y-2.5 mt-3 animate-fade-in relative"
              >
                <div className="flex items-center justify-between text-xs font-['JetBrains_Mono'] text-[#B88746] font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    BOOK 30-MIN ARCHITECTURE CALL
                  </span>
                  <button
                    type="button"
                    onClick={() => setLeadFormOpen(false)}
                    className="text-stone-400 hover:text-white"
                    aria-label="Close booking form"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Your Name / Company"
                  value={contactInfo.name}
                  onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131210] border border-[#3A332E] text-xs text-white placeholder:text-stone-500 focus:outline-none focus:border-[#B88746]"
                  required
                />

                <input
                  type="text"
                  placeholder="WhatsApp, Phone, or Work Email"
                  value={contactInfo.contact}
                  onChange={(e) => setContactInfo({ ...contactInfo, contact: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131210] border border-[#3A332E] text-xs text-white placeholder:text-stone-500 focus:outline-none focus:border-[#B88746]"
                  required
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Industry / Use Case"
                    value={contactInfo.vertical}
                    onChange={(e) => setContactInfo({ ...contactInfo, vertical: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131210] border border-[#3A332E] text-xs text-white placeholder:text-stone-500 focus:outline-none focus:border-[#B88746]"
                  />
                  <select
                    value={contactInfo.timeWindow}
                    onChange={(e) => setContactInfo({ ...contactInfo, timeWindow: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-xl bg-[#131210] border border-[#3A332E] text-xs text-white focus:outline-none focus:border-[#B88746]"
                  >
                    <option value="ASAP Today (Priority)">ASAP Today</option>
                    <option value="Tomorrow Morning">Tomorrow AM</option>
                    <option value="Tomorrow Afternoon">Tomorrow PM</option>
                    <option value="This Week">This Week</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingLead}
                  className="w-full py-2.5 rounded-xl bg-[#B88746] hover:bg-[#C5A059] disabled:opacity-60 text-[#131210] font-semibold text-xs tracking-tight transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isSubmittingLead ? "Confirming Slot..." : "Confirm Architecture Call"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input */}
          <div className="p-3 bg-[#181614] border-t border-[#2A2723] flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask anything about our systems or scope a project..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#131210] border border-[#2D2824] text-xs text-[#F6EFE2] placeholder:text-stone-500 focus:outline-none focus:border-[#B88746]/60"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim()}
              className="w-9 h-9 rounded-xl bg-[#B88746] hover:bg-[#C5A059] disabled:opacity-40 disabled:hover:bg-[#B88746] text-[#131210] flex items-center justify-center transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default InteractiveConcierge;
