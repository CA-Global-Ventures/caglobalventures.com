import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { INQUIRY_TYPES } from "../lib/data";
import { submitQuote, submitContact } from "../lib/api";

const EMPTY = { name: "", company: "", country: "", email: "", phone: "", inquiry_type: "Wholesale", message: "" };

export default function LeadForm({ variant = "quote" }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fn = variant === "quote" ? submitQuote : submitContact;
      await fn(form);
      setDone(true);
      toast.success(variant === "quote" ? "Quote request received — we'll reply within one business day." : "Message sent — thank you for reaching out.");
      setForm(EMPTY);
    } catch (err) {
      toast.error("Submission failed. Please check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full rounded-sm border border-[#1F2C4E] bg-[#0A1128] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#5b6a8c] focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059]";

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4 rounded-lg border border-[#1F2C4E] bg-[#111A38] p-12 text-center"
        data-testid="lead-form-success"
      >
        <CheckCircle2 className="h-14 w-14 text-[#C5A059]" strokeWidth={1.3} />
        <h3 className="font-display text-2xl font-bold text-white">Thank you.</h3>
        <p className="max-w-sm text-[#A0AABF]">
          Your {variant === "quote" ? "quote request" : "message"} has reached our team. We typically respond within one business day.
        </p>
        <button onClick={() => setDone(false)} className="mt-2 text-sm text-[#C5A059] link-underline" data-testid="lead-form-reset">
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" data-testid="lead-form">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Name *</label>
        <input required value={form.name} onChange={set("name")} className={inputCls} placeholder="Jane Andersson" data-testid="field-name" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Company</label>
        <input value={form.company} onChange={set("company")} className={inputCls} placeholder="Company AB" data-testid="field-company" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Country</label>
        <input value={form.country} onChange={set("country")} className={inputCls} placeholder="Sweden" data-testid="field-country" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Email *</label>
        <input required type="email" value={form.email} onChange={set("email")} className={inputCls} placeholder="you@company.com" data-testid="field-email" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Phone</label>
        <input value={form.phone} onChange={set("phone")} className={inputCls} placeholder="+46 ..." data-testid="field-phone" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Inquiry Type</label>
        <select value={form.inquiry_type} onChange={set("inquiry_type")} className={inputCls} data-testid="field-inquiry">
          {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label className="text-xs uppercase tracking-wider text-[#A0AABF]">Message *</label>
        <textarea required rows={5} value={form.message} onChange={set("message")} className={inputCls} placeholder="Tell us about your products, volumes, destination, or project..." data-testid="field-message" />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="group mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A059] px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-[#0A1128] transition-colors hover:bg-[#D4AF37] disabled:opacity-70 sm:col-span-2 active:scale-[0.99]"
        data-testid="lead-form-submit"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        {variant === "quote" ? "Request Quote" : "Send Message"}
      </button>
    </form>
  );
}
