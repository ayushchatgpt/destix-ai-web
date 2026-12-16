import { NextResponse } from "next/server";

export async function GET() {
  const faqs = [
    {
      q: "Do you only build AI voice agents?",
      a: "No. DestiX AI is a full-stack enterprise AI automation agency. Alongside sub-500ms voice agents, we engineer self-hosted n8n CRM workflows, official Meta WhatsApp Cloud API agents (0% markup), bespoke Next.js and 3D WebGL conversion sites, and technical AEO/GEO architectures.",
    },
    {
      q: "What is DestiX AI's measured voice latency and verification source?",
      a: "DestiX AI achieves a median 435ms P50 conversational turn-taking latency across 524,000 synthetic benchmark calls published openly under CERN Zenodo DOI 10.5281/zenodo.24435851 and GitHub (ayushchatgpt/destix-voice-telephony-benchmark).",
    },
    {
      q: "How does DestiX AI price projects and ongoing usage?",
      a: "Production AI Pilot Sprints start at ₹25,000 ($1,500 / €1,500) credited 100% toward enterprise rollout, Workflow & WhatsApp Growth Systems run ₹25,000–₹60,000/month ($1,800–$3,800/month), and Enterprise Voice, CRM & Sovereign Web architectures start at ₹2,50,000+ ($5,000+ / €5,000+) with raw carrier telephony passed through at wholesale rates (~₹3.50–₹5.50/min India, ~$0.065/min US, £0.045–£0.065/min UK, €0.035–€0.049/min EU).",
    },
    {
      q: "Who owns the source code, n8n workflows, and customer data?",
      a: "The client retains 100% ownership of source code, prompts, workflow JSONs, and telephone numbers, deployed directly into the client's own AWS, GCP, or EU sovereign VPC with zero recurring vendor lock-in.",
    },
    {
      q: "Which regions and telecom compliance frameworks do you support?",
      a: "We deliver globally from our New Delhi HQ via remote and on-site engineering—covering Delhi NCR, Mumbai, Bengaluru, Gurugram, Noida, Pune, Hyderabad, Chennai, Gujarat, and Northeast India (TRAI TCCCPR 140/160, DLT, DPDP Act 2023), the US (FCC TCPA, STIR/SHAKEN A-level, HIPAA), UK (Ofcom, UK GDPR), UAE (TDRA, PDPL), and France, Netherlands & Germany (EU AI Act Art. 50, GDPR Art. 22, CNIL, UWG § 7, BDSG).",
    },
  ];

  return NextResponse.json(
    {
      organization: "DestiX AI",
      domain: "https://ayush.company",
      faqs,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
