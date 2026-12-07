import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { leadData, telemetry, transcript } = body;

    const timestamp = new Date().toISOString();
    const report = {
      event: "CONCIERGE_LEAD_DISPATCH",
      timestamp,
      lead: {
        name: leadData?.name || "Anonymous Executive",
        contact: leadData?.contact || "Not provided",
        vertical: leadData?.vertical || "General High-Ticket",
        callVolume: leadData?.callVolume || "Unspecified",
        notes: leadData?.notes || "",
      },
      activityTrail: {
        currentSection: telemetry?.currentSection || "Homepage",
        visitedSections: telemetry?.visitedSections || [],
        dwellTimeSeconds: telemetry?.dwellTimeSeconds || 0,
        scrollDepthPercent: telemetry?.scrollDepthPercent || 0,
        referrer: telemetry?.referrer || "Direct",
        userAgent: telemetry?.userAgent || "Unknown Device",
      },
      transcriptSummary: transcript?.map((t: { sender: string; text: string; timestamp: string }) => `[${t.timestamp}] ${t.sender.toUpperCase()}: ${t.text}`).join("\n") || "No dialogue recorded.",
    };

    // 1. Log to server audit log
    console.log("=================================================");
    console.log("🚨 [DESTIX CONCIERGE TELEMETRY REPORT]");
    console.log(JSON.stringify(report, null, 2));
    console.log("=================================================");

    const normalizedContact = (report.lead.contact || "").trim().toLowerCase();
    const normalizedNotes = (report.lead.notes || "").trim();
    const hasRealContact =
      normalizedContact.length > 0 &&
      !["not provided", "not submitted", "none", "n/a"].includes(normalizedContact);
    const hasCustomNotes =
      normalizedNotes.length > 0 &&
      normalizedNotes !== "Concierge Session Telemetry Dispatch";
    const hasActionableLead = hasRealContact || hasCustomNotes;

    const dispatches: Promise<unknown>[] = [];

    // 2. Dispatch actionable leads directly to Web3Forms (inbox delivery)
    const web3AccessKey =
      process.env.WEB3FORMS_ACCESS_KEY || "309b2462-e5a9-417a-b2e0-6f7402aab022";
    if (hasActionableLead && web3AccessKey) {
      const emailBody = `
🚨 NEW DESTIX AI INBOUND LEAD (${report.lead.vertical})

• Name: ${report.lead.name}
• Contact: ${report.lead.contact}
• Volume / Scope: ${report.lead.callVolume}
• Notes: ${report.lead.notes || "None"}

Source Page: ${report.activityTrail.currentSection}
Referrer: ${report.activityTrail.referrer}
Timestamp: ${timestamp}

Transcript / Context:
${report.transcriptSummary}
      `.trim();

      dispatches.push(
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: "https://ayush.company",
            Referer: "https://ayush.company/",
          },
          body: JSON.stringify({
            access_key: web3AccessKey,
            subject: `🚨 [DESTIX LEAD] ${report.lead.vertical}: ${report.lead.name} (${report.lead.contact})`,
            from_name: "DestiX AI Lead Engine",
            name: report.lead.name,
            contact: report.lead.contact,
            vertical: report.lead.vertical,
            message: emailBody,
          }),
        })
          .then((r) => r.json())
          .then((data) => console.log("Concierge Web3Forms Status:", data))
          .catch((err) => console.error("Failed Web3Forms dispatch:", err))
      );
    }

    // 3. Dispatch to external webhook if configured (n8n, Make, Slack, or Discord)
    const webhookUrl = process.env.LEAD_WEBHOOK_URL || process.env.N8N_LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      dispatches.push(
        fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(report),
        }).catch((webhookErr) =>
          console.error("Failed to forward lead to external webhook:", webhookErr)
        )
      );
    }

    // 4. Optional Discord / Telegram alerts
    const discordWebhook = process.env.DISCORD_WEBHOOK_URL;
    if (hasActionableLead && discordWebhook) {
      dispatches.push(
        fetch(discordWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: "DestiX AI Lead Engine",
            content: `🚨 **${report.lead.vertical}**: **${report.lead.name}** (${report.lead.contact}) — ${report.lead.callVolume}\n${report.lead.notes}`,
          }),
        }).catch((err) => console.error("Failed Discord concierge dispatch:", err))
      );
    }

    if (dispatches.length > 0) {
      await Promise.race([
        Promise.allSettled(dispatches),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ]);
    }

    return NextResponse.json({
      success: true,
      message: "Lead telemetry recorded and dispatched to studio principal.",
      receivedAt: timestamp,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in /api/concierge-lead:", message);
    return NextResponse.json(
      { error: "Failed to process concierge telemetry lead" },
      { status: 500 }
    );
  }
}
