"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { budgets, contactSchema, enquiryTypes, type ContactInput } from "@/lib/contact-schema";
import { services, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] outline-none transition-colors placeholder:text-faint hover:border-line-strong focus:border-ink";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { type: "New project", service: "", company: "", website: "" },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("type") === "call") setValue("type", "Book a call");
    const svc = params.get("service");
    if (svc && services.some((s) => s.slug === svc)) setValue("service", svc);
  }, [setValue]);

  const type = useWatch({ control, name: "type" });
  const budget = useWatch({ control, name: "budget" });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong");
      setStatus("done");
      reset();
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong");
      setStatus("error");
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-[520px] flex-col items-start justify-center rounded-[28px] border border-line bg-surface p-10"
            role="status"
          >
            <CheckCircle2 className="h-10 w-10 text-mint" />
            <h2 className="h3 mt-6">Thanks, we have your message.</h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">An engineer will reply within one business day. If it is urgent, email {site.email}.</p>
            <button onClick={() => setStatus("idle")} className="mt-8 text-sm font-medium text-accent">Send another message</button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-[28px] border border-line bg-surface p-6 md:p-10"
            noValidate
          >
            <fieldset>
              <legend className="text-sm font-medium">What can we help with?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {enquiryTypes.map((t) => (
                  <label key={t} className={cn("cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent", type === t ? "border-ink bg-ink text-white" : "border-line hover:border-ink")}>
                    <input type="radio" value={t} {...register("type")} className="sr-only" />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Field label="Your name" error={errors.name?.message} id="name">
                <input id="name" autoComplete="name" className={field} placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
              </Field>
              <Field label="Work email" error={errors.email?.message} id="email">
                <input id="email" type="email" autoComplete="email" className={field} placeholder="jane@company.com" {...register("email")} aria-invalid={!!errors.email} />
              </Field>
              <Field label="Company (optional)" id="company">
                <input id="company" autoComplete="organization" className={field} placeholder="Company name" {...register("company")} />
              </Field>
              <Field label="Service (optional)" id="service">
                <select id="service" className={cn(field, "appearance-none")} {...register("service")}>
                  <option value="">Not sure yet</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>{s.title}</option>
                  ))}
                </select>
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-medium">Estimated budget (optional)</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <label key={b} className={cn("cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent", budget === b ? "border-accent bg-accent-50 text-accent" : "border-line hover:border-ink")}>
                    <input type="radio" value={b} {...register("budget")} className="sr-only" />
                    {b}
                  </label>
                ))}
              </div>
              {errors.budget && <p className="mt-1.5 text-xs text-[#B42318]">Please pick a budget range or leave it empty.</p>}
            </fieldset>

            <div className="mt-6">
              <Field label="Project details" error={errors.message?.message} id="message">
                <textarea id="message" rows={5} className={cn(field, "resize-y")} placeholder="What are you building, who is it for, and when do you need it?" {...register("message")} aria-invalid={!!errors.message} />
              </Field>
            </div>

            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />

            {status === "error" && <p className="mt-5 rounded-xl bg-[#FDEFEF] px-4 py-3 text-sm text-[#B42318]" role="alert">{serverError}</p>}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">We reply within one business day. Your details are used only to respond.</p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-medium text-white transition-colors hover:bg-accent disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {status === "sending" ? "Sending" : type === "Book a call" ? "Request a call" : "Send enquiry"}
                {status !== "sending" && <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-[#B42318]">{error}</p>}
    </div>
  );
}
