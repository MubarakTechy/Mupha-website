"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { PROPERTY_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, validateEnquiry, type EnquiryInput, type FieldErrors } from "@/lib/utils/validation";
import { SITE, whatsappLink } from "@/lib/data/site";
import { buildEnquiryMessage } from "@/lib/utils/Whatapp";

type Status = "idle" | "submitting" | "success";

const empty = (type: "contact" | "quote", service = ""): EnquiryInput => ({
  type, name: "", phone: "", email: "", service, location: "", message: "", propertyType: "", timeline: "", website: "",
});

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-graphite/55">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-warmred-dark">
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ type, defaultService = "" }: { type: "contact" | "quote"; defaultService?: string }) {
  const [values, setValues] = useState<EnquiryInput>(empty(type, defaultService));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState("");
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isQuote = type === "quote";

  const set = (k: keyof EnquiryInput, v: string) => {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };
  const aria = (k: keyof EnquiryInput, hint = false) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : hint ? `${k}-hint` : undefined,
  });

  const focusFirst = (errs: FieldErrors) => {
    const first = (["name", "phone", "email", "service", "location", "message"] as const).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) return focusFirst(errs);

    setStatus("submitting");

    // 1) Open WhatsApp with the full enquiry pre-written to Mupha's number.
    //    This must happen directly inside the click so phone browsers do not block it.
    const url = whatsappLink(buildEnquiryMessage(values));
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    setWaUrl(url);
    setPopupBlocked(!win);

    // 2) Also email the enquiry if email delivery is configured (optional backup).
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json().catch(() => ({}));
      setEmailSent(res.ok && data.ok === true);
    } catch {
      setEmailSent(false);
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-graphite/15 bg-white p-8 sm:p-10">
        <CheckCircle2 size={40} className="text-warmred" aria-hidden />
        <h2 className="h-display mt-5 text-3xl sm:text-4xl">{popupBlocked ? "One last step: open WhatsApp." : "WhatsApp is open. Tap Send to finish."}</h2>
        <p className="mt-3 max-w-xl text-graphite/75">
          Your {isQuote ? "quote request" : "enquiry"} is written out and ready in a WhatsApp chat with Mupha Interior Design.
          <strong> It is only delivered once you press Send in WhatsApp.</strong>
          {emailSent ? " We have also received a copy by email." : ""}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle size={17} aria-hidden /> {popupBlocked ? "Open WhatsApp" : "Re-open WhatsApp"}</a>
          <a href={`tel:${SITE.phone.tel}`} className="btn-outline">Call {SITE.phone.display}</a>
        </div>
        {isQuote && (
          <ol className="mt-10 space-y-4 border-t border-graphite/15 pt-8 text-sm">
            <li className="font-semibold">What happens next</li>
            {["We review the details of your project.", "We contact you to clarify requirements or arrange a consultation.", "We prepare a quotation for the agreed scope of work."].map((t, i) => (
              <li key={t} className="flex gap-4"><span className="font-display text-2xl leading-none text-warmred">0{i + 1}</span><span className="pt-1">{t}</span></li>
            ))}
          </ol>
        )}
        <button type="button" className="mt-8 text-sm font-semibold underline underline-offset-4 hover:text-warmred" onClick={() => { setValues(empty(type, defaultService)); setStatus("idle"); }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={status === "submitting"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" className="field" placeholder="Your full name" value={values.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="0802 123 4567" value={values.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="email" label="Email address" error={errors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="field" placeholder="name@example.com" value={values.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
        </Field>
        <Field id="service" label="Service required" error={errors.service}>
          <select id="service" name="service" className="field" value={values.service} onChange={(e) => set("service", e.target.value)} {...aria("service")}>
            <option value="">Select a service</option>
            {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <Field id="location" label="Project location" error={errors.location} hint="Area and city or state, e.g. Maitama, Abuja.">
        <input id="location" name="location" autoComplete="address-level2" className="field" placeholder="Where is the project?" value={values.location} onChange={(e) => set("location", e.target.value)} {...aria("location", true)} />
      </Field>
      {isQuote && (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="propertyType" label="Property type (optional)" error={errors.propertyType}>
            <select id="propertyType" className="field" value={values.propertyType} onChange={(e) => set("propertyType", e.target.value)} {...aria("propertyType")}>
              <option value="">Select</option>
              {PROPERTY_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field id="timeline" label="Timeline (optional)">
            <select id="timeline" className="field" value={values.timeline} onChange={(e) => set("timeline", e.target.value)}>
              <option value="">Select</option>
              {TIMELINE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      )}
      <Field id="message" label="Project description" error={errors.message} hint="Room types, approximate size, the look you want, any drawings or photos you can send later on WhatsApp.">
        <textarea id="message" name="message" rows={5} className="field resize-y" placeholder="Tell us about your project" value={values.message} onChange={(e) => set("message", e.target.value)} {...aria("message", true)} />
      </Field>

      {/* Honeypot: hidden from people, visible to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={(e) => set("website", e.target.value)} /></label>
      </div>

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[220px]">
        {status === "submitting" ? (<><Loader2 size={18} className="animate-spin" aria-hidden /> Opening WhatsApp…</>) : (<><Send size={17} aria-hidden /> {isQuote ? "Send quote request via WhatsApp" : "Send enquiry via WhatsApp"}</>)}
      </button>
      <p className="text-xs text-graphite/55">This opens WhatsApp with your details already written. Press Send there to deliver it to Mupha. We use your details only to respond to your enquiry.</p>
    </form>
  );
}