"use client";

import React, { useState } from "react";
import { ArrowUpRight, ShieldCheck, CheckCircle2, Check } from "lucide-react";
import { PUBLISHED_PACKAGES } from "@/data/locations";

interface ScopingModelProps {
  onOpenBooking: () => void;
}

export function ScopingModel({ onOpenBooking }: ScopingModelProps) {
  const [minutes, setMinutes] = useState(15000);
  const [currency, setCurrency] = useState<"inr" | "usd" | "eur">("inr");

  const traditionalCost = Math.round(minutes * 1.2);
  const saasCost = Math.round(minutes * 0.3);

  const destixRate =
    minutes > 50000 ? 0.045 : minutes > 20000 ? 0.052 : minutes > 5000 ? 0.065 : 0.08;
  const destixCost = Math.round(minutes * destixRate + 450);

  const monthlySavings = Math.max(0, traditionalCost - destixCost);
  const annualSavings = monthlySavings * 12;
  const savingsPercent = Math.round(((traditionalCost - destixCost) / traditionalCost) * 100);

  return (
    <section id="scoping-model" className="scroll-mt-28 py-16 sm:py-20 bg-[#F6F4EE] relative border-b border-[#E2DDD1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDE8DC] border border-[#E2DDD1] text-[11px] font-['JetBrains_Mono'] tracking-[0.2em] text-[#55514B] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B88746]" />
              (07) TRANSPARENT PACKAGES &amp; UNIT ECONOMICS
            </div>
            <h2 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-6xl text-[#181614] leading-[1.0]">
              Published turnkey packages.{" "}
              <span className="italic text-[#B88746]">Wholesale carrier math.</span>
            </h2>
          </div>

          {/* Currency Switcher */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E2DDD1] self-start md:self-end">
            {[
              { id: "inr" as const, label: "INR ₹" },
              { id: "usd" as const, label: "USD $" },
              { id: "eur" as const, label: "EUR €" },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCurrency(c.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-['JetBrains_Mono'] font-semibold transition-colors cursor-pointer ${
                  currency === c.id
                    ? "bg-[#181614] text-[#F6EFE2]"
                    : "text-[#55514B] hover:text-[#181614]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Published Turnkey Starting Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {PUBLISHED_PACKAGES.map((pkg, idx) => {
            const price =
              currency === "inr"
                ? pkg.inrPrice
                : currency === "usd"
                ? pkg.usdPrice
                : pkg.eurPrice;
            const highlight = idx === 2;
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all ${
                  highlight
                    ? "bg-[#131210] text-[#F6EFE2] border-2 border-[#2563EB] shadow-xl"
                    : "bg-white text-[#181614] border border-[#E2DDD1] hover:border-[#2563EB]/60 shadow-xs"
                }`}
              >
                <div>
                  <div className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-wider text-[#B88746] font-semibold mb-2">
                    {pkg.cadence}
                  </div>
                  <h3 className="font-['Instrument_Serif'] text-2xl leading-tight mb-2">
                    {pkg.name}
                  </h3>
                  <div className={`font-['Instrument_Serif'] text-3xl mb-3 ${highlight ? "text-[#60A5FA]" : "text-[#B88746]"}`}>
                    {price}
                  </div>
                  <p className={`text-xs leading-relaxed mb-5 ${highlight ? "text-[#C5BDB1]" : "text-[#55514B]"}`}>
                    {pkg.bestFor}
                  </p>
                  <ul className="space-y-2 mb-6 pt-4 border-t border-current/10">
                    {pkg.deliverables.map((d) => (
                      <li key={d} className={`flex items-start gap-2 text-xs ${highlight ? "text-[#D8D2C5]" : "text-[#46423D]"}`}>
                        <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${highlight ? "text-[#60A5FA]" : "text-[#B88746]"}`} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenBooking}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    highlight
                      ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white"
                      : "bg-[#181614] hover:bg-[#2563EB] text-[#F6EFE2] hover:text-white"
                  }`}
                >
                  <span>Scope This Tier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Minutes & Cost Savings Modeler (Hydration-Safe en-US Formatting) */}
        <div className="rounded-3xl bg-white border border-[#E2DDD1] p-7 sm:p-10 shadow-xs mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-['JetBrains_Mono'] text-[#B88746] uppercase tracking-wider block mb-1 font-bold">
                MONTHLY CALL VOLUME PASS-THROUGH SIMULATOR
              </span>
              <h3 className="font-['Instrument_Serif'] text-3xl text-[#181614]">
                Compare wholesale carrier pass-through vs. SaaS markups.
              </h3>
            </div>

            <div className="inline-flex items-baseline gap-2 bg-[#F6F4EE] px-5 py-2.5 rounded-2xl border border-[#E2DDD1]">
              <span className="font-['Instrument_Serif'] text-3xl font-bold text-[#181614]">
                {minutes.toLocaleString("en-US")}
              </span>
              <span className="text-xs font-['JetBrains_Mono'] text-[#888277]">
                MINS / MO
              </span>
            </div>
          </div>

          <input
            aria-label="Estimated monthly calling minutes"
            type="range"
            min={1000}
            max={100000}
            step={1000}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="w-full h-3 bg-[#EDE8DC] rounded-lg appearance-none cursor-pointer accent-[#B88746] mb-3"
          />

          <div className="flex justify-between text-[11px] font-['JetBrains_Mono'] text-[#888277] mb-8">
            <span>1,000 mins</span>
            <span>25,000 mins</span>
            <span>50,000 mins</span>
            <span>75,000 mins</span>
            <span>100,000 mins</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <span className="text-[11px] font-['JetBrains_Mono'] text-[#888277] uppercase tracking-wider block mb-1.5">
                Traditional Call Center ($1.20/min)
              </span>
              <div className="font-['Instrument_Serif'] text-3xl text-rose-700 font-bold mb-1">
                ${traditionalCost.toLocaleString("en-US")}
                <span className="text-xs font-normal text-[#888277]"> /mo</span>
              </div>
              <p className="text-xs text-[#55514B]">
                Shift wages, recruitment churn &amp; manual callback delays.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F6F4EE] border border-[#E2DDD1]">
              <span className="text-[11px] font-['JetBrains_Mono'] text-[#888277] uppercase tracking-wider block mb-1.5">
                Wrapper SaaS ($0.30/min)
              </span>
              <div className="font-['Instrument_Serif'] text-3xl text-amber-700 font-bold mb-1">
                ${saasCost.toLocaleString("en-US")}
                <span className="text-xs font-normal text-[#888277]"> /mo</span>
              </div>
              <p className="text-xs text-[#55514B]">
                Multi-tenant markups without VPC ownership or SIP tuning.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border-2 border-[#B88746] shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-['JetBrains_Mono'] text-[#B88746] uppercase tracking-wider font-bold">
                  DestiX AI Pass-Through
                </span>
                <span className="px-2 py-0.5 rounded bg-[#EDE8DC] text-[10px] font-['JetBrains_Mono'] text-[#B88746] font-bold">
                  ${destixRate}/min effective
                </span>
              </div>
              <div className="font-['Instrument_Serif'] text-3xl text-[#181614] font-bold mb-1">
                ${destixCost.toLocaleString("en-US")}
                <span className="text-xs font-normal text-[#888277]"> /mo est.</span>
              </div>
              <p className="text-xs text-[#55514B]">
                ~₹3.50–₹5.50/min India &bull; ~$0.065/min US &bull; £0.045/min UK &bull; €0.035/min EU.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#131210] text-[#F6EFE2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-wider text-[#B88746] mb-1">
                ESTIMATED ANNUAL OPERATING REDUCTION ({savingsPercent}% SAVINGS)
              </div>
              <div className="font-['Instrument_Serif'] text-2xl sm:text-3xl">
                ${annualSavings.toLocaleString("en-US")}{" "}
                <span className="text-sm text-[#A89F93] font-sans font-normal">
                  modeled annual savings vs. manual seats
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-6 py-3 rounded-full bg-[#B88746] hover:bg-[#C5A059] text-[#131210] font-semibold text-xs inline-flex items-center gap-2 shrink-0 cursor-pointer transition-colors"
            >
              <span>Run Written 5x ROI Model</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 5x Hurdle Guarantee Bar */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2DDD1] flex flex-wrap items-center justify-between gap-4 text-xs text-[#55514B]">
          <div className="flex items-center gap-2.5 font-medium text-[#181614]">
            <ShieldCheck className="w-4 h-4 text-[#B88746] shrink-0" />
            <span>Every bespoke build clears a documented 5x 12-month ROI hurdle before contract signing.</span>
          </div>
          <div className="flex flex-wrap gap-4 font-['JetBrains_Mono'] text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B88746]" />
              100% Client IP Transfer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B88746]" />
              Zero Platform Seat Rent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScopingModel;
