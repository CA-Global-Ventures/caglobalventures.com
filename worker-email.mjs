import website from "./.ca-deploy/frontend/worker/index.mjs";

// Send only internal alerts to the verified business Gmail. Never use a
// visitor-supplied recipient or sender, and never send a customer auto-reply.
const FROM = "enquiries@caglobalventures.com";
const TO = "info.caglobalventures@gmail.com";
const SUBJECTS = {
  "/api/contact": "CA Global Ventures — New website enquiry",
  "/api/quote": "CA Global Ventures — New quote request"
};
const safeReplyTo = value => /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(value || "");

// Read the already validated, persisted enquiry. If delivery fails, the
// original submission remains successful and available in the admin dashboard.
async function notify(env, response, path) {
  let enquiryId;
  try {
    ({id: enquiryId} = await response.json());
    const lead = await env.DB.prepare(
      "SELECT * FROM leads WHERE id = ? AND category = ?"
    ).bind(enquiryId, path.slice(5)).first();
    if (!lead || !env.ENQUIRY_EMAIL) throw new Error("Missing lead or email binding");
    const text = [
      "A new enquiry was submitted on the CA Global Ventures website.",
      "",
      "Name: " + lead.name,
      "Company: " + (lead.company || "—"),
      "Country: " + (lead.country || "—"),
      "Email: " + lead.email,
      "Phone: " + (lead.phone || "—"),
      "Enquiry type: " + lead.inquiry_type,
      "Received (UTC): " + lead.created_at,
      "",
      "Message:",
      lead.message,
      "",
      "Reference: " + lead.id,
      "View all enquiries: https://caglobalventures.com/admin"
    ].join("\n");
    const message = {
      from: FROM, to: TO, subject: SUBJECTS[path], text
    };
    if (safeReplyTo(lead.email)) message.replyTo = lead.email;
    await env.ENQUIRY_EMAIL.send(message);
  } catch (error) {
    // Don't log names, emails, message content or raw provider errors.
    console.error("Enquiry email notification failed", enquiryId || "unknown",
      typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? error.code : "SEND_FAILED");
  }
}

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname.replace(/\/$/, "");
    const response = await website.fetch(request, env, ctx);
    if (request.method === "POST" && Object.hasOwn(SUBJECTS, path) && response.status === 201) {
      const delivery = notify(env, response.clone(), path);
      if (ctx?.waitUntil) ctx.waitUntil(delivery);
      else await delivery;
    }
    return response;
  }
};
