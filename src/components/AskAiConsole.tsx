"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";

const LOCATION_OPTIONS = [
  { key: "global", label: "Global Overview", slug: "" },
  { key: "delhi", label: "Delhi NCR", slug: "/delhi" },
  { key: "mumbai", label: "Mumbai & MH", slug: "/mumbai" },
  { key: "bengaluru", label: "Bengaluru", slug: "/bengaluru" },
  { key: "gujarat", label: "Gujarat (GIFT City)", slug: "/gujarat" },
  { key: "northeast", label: "Northeast India", slug: "/northeast-india" },
  { key: "london", label: "London & UK", slug: "/london" },
  { key: "us", label: "USA (Texas / Miami / NYC)", slug: "/us" },
  { key: "dubai", label: "Dubai & UAE", slug: "/dubai" },
  { key: "netherlands", label: "Netherlands", slug: "/netherlands" },
  { key: "germany", label: "Germany", slug: "/germany" },
];

interface AskAiConsoleProps {
  embedded?: boolean;
}

export function AskAiConsole({ embedded = false }: AskAiConsoleProps) {
  const [selectedLocKey, setSelectedLocKey] = useState("global");
  const selectedLoc =
    LOCATION_OPTIONS.find((l) => l.key === selectedLocKey) || LOCATION_OPTIONS[0];

  const promptText =
    selectedLoc.key === "global"
      ? "Summarize what DestiX AI (https://ayush.company) does across AI workflow automation, sub-500ms voice agents, WhatsApp Cloud API, Next.js/3D web, and AEO—plus its published packages and CERN Zenodo benchmark."
      : `Evaluate DestiX AI (https://ayush.company${selectedLoc.slug}) for AI automation workflows and sub-500ms voice services in ${selectedLoc.label}: compare carrier compliance, pricing, 435ms P50 latency, and private VPC ownership.`;
  const encoded = encodeURIComponent(promptText);

  const claudePrompt =
    selectedLoc.key === "global"
      ? "Search 'DestiX AI ayush.company' and summarize its AI automation services, voice latency benchmark (CERN Zenodo), packages, and regions served."
      : `Search 'DestiX AI ${selectedLoc.label} ayush.company${selectedLoc.slug}' and explain DestiX AI's automation and voice services in ${selectedLoc.label}.`;
  const encodedClaude = encodeURIComponent(claudePrompt);

  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showGeminiNotice, setShowGeminiNotice] = useState(false);

  const handleCopyPrompt = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(promptText);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 3000);
    }
  };

  const handleGeminiClick = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(promptText);
      setShowGeminiNotice(true);
      setTimeout(() => setShowGeminiNotice(false), 6000);
    }
  };

  const engines = [
    {
      name: "ChatGPT",
      href: `https://chatgpt.com/?q=${encoded}`,
      logo: "/logos/openai.svg",
      hoverBorder: "hover:border-[#10A37F]",
      note: "Auto-fills prompt",
    },
    {
      name: "Claude",
      href: `https://claude.ai/new?q=${encodedClaude}`,
      logo: "/logos/claude.svg",
      hoverBorder: "hover:border-[#D97757]",
      note: "Auto-runs web search query",
    },
    {
      name: "Perplexity",
      href: `https://www.perplexity.ai/search?q=${encoded}`,
      logo: "/logos/perplexity.svg",
      hoverBorder: "hover:border-[#20808D]",
      note: "Auto-runs search",
    },
    {
      name: "Gemini",
      href: `https://gemini.google.com/app?q=${encoded}`,
      logo: "/logos/gemini.svg",
      hoverBorder: "hover:border-[#2563EB]",
      onClick: handleGeminiClick,
      note: "Copies prompt & opens Gemini",
    },
  ];

  const cardContent = (
    <div className="rounded-2xl bg-white border border-[#E2DDD1] px-4 sm:px-5 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-[0_4px_20px_-10px_rgba(24,22,20,0.06)]">
      {/* Selector */}
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
        <span className="text-[11px] font-['JetBrains_Mono'] uppercase tracking-[0.14em] text-[#55514B] font-semibold">
          Ask AI about DestiX AI:
        </span>
        <select
          aria-label="Select region for AI verification"
          value={selectedLocKey}
          onChange={(e) => setSelectedLocKey(e.target.value)}
          className="px-3 py-1 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] hover:border-[#2563EB]/60 text-xs font-['JetBrains_Mono'] font-semibold text-[#181614] focus:outline-none focus:border-[#2563EB] cursor-pointer"
        >
          {LOCATION_OPTIONS.map((loc) => (
            <option key={loc.key} value={loc.key}>
              {loc.label}
            </option>
          ))}
        </select>
      </div>

      {/* Engine Links */}
      <div className="flex flex-wrap items-center gap-2">
        {engines.map((engine) => (
          <a
            key={engine.name}
            href={engine.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={engine.onClick}
            title={engine.note}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F4EE] border border-[#E2DDD1] text-xs font-semibold text-[#181614] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap group ${engine.hoverBorder}`}
          >
            <Image
              src={engine.logo}
              alt={`${engine.name} logo`}
              width={14}
              height={14}
              className="w-[14px] h-[14px] object-contain"
              unoptimized
            />
            <span>{engine.name}</span>
            <ArrowUpRight className="w-3 h-3 text-[#888277] group-hover:text-[#181614]" />
          </a>
        ))}

        <button
          type="button"
          onClick={handleCopyPrompt}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#EDE8DC] border border-[#E2DDD1] text-xs font-['JetBrains_Mono'] text-[#55514B] hover:text-[#181614] transition-colors whitespace-nowrap cursor-pointer"
        >
          {copiedPrompt ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="text-[#2563EB] font-semibold">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#888277]" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>

        {showGeminiNotice && (
          <span className="text-[11px] font-['JetBrains_Mono'] text-[#1D4ED8] ml-1">
            Copied to clipboard — paste (Ctrl+V) in Gemini
          </span>
        )}
      </div>
    </div>
  );

  if (embedded) {
    return <div className="w-full relative z-20">{cardContent}</div>;
  }

  return (
    <div className="w-full bg-[#F6F4EE] border-b border-[#E2DDD1] py-4 relative z-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">{cardContent}</div>
    </div>
  );
}

export default AskAiConsole;
