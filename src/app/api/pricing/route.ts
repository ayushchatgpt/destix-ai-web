import { NextResponse } from "next/server";
import { PUBLISHED_PACKAGES } from "@/data/locations";

export async function GET() {
  const payload = {
    organization: "DestiX AI",
    domain: "https://ayush.company",
    pricingPolicy: "Published starter sprints and retainers plus direct wholesale carrier pass-through (zero software seat markup, 100% client source-code IP ownership).",
    hurdleRatePolicy: "All bespoke enterprise engagements require a documented 5x modeled 12-month ROI before kickoff.",
    publishedPackages: PUBLISHED_PACKAGES,
    wholesaleCarrierRatesByRegion: {
      india: "₹3.50 – ₹5.50 / conversation minute (+91 Tata Tele / Airtel / Exotel PRI)",
      unitedStates: "~$0.065 / conversation minute (Telnyx / Twilio STIR/SHAKEN A-Level)",
      unitedKingdom: "£0.045 – £0.065 / conversation minute (+44 BT / Gamma SIP)",
      europeUnion: "€0.035 – €0.049 / conversation minute (France / Netherlands / Germany EU VPC)",
      uaeDubai: "AED 0.25 – AED 0.35 / conversation minute (+971 compliant routing)",
      whatsappCloudApi: "0% markup above official Meta Cloud API conversation fees",
    },
    pricingPageUrl: "https://ayush.company/pricing",
    roiCalculatorUrl: "https://ayush.company/tools/roi-calculator",
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
