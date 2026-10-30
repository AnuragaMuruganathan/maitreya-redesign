"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { contact, site } from "@/lib/content";
import { submitToWeb3Forms } from "@/lib/web3forms";

type Field = "firstName" | "lastName" | "email" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: Record<Field, string>): Errors {
  const e: Errors = {};
  if (!data.firstName.trim()) e.firstName = "Please add your first name.";
  if (!data.lastName.trim()) e.lastName = "Please add your last name.";
  if (!EMAIL.test(data.email.trim())) e.email = "Please enter a valid email.";
  if (data.message.trim().length < 5) e.message = "Please write a short message.";
  return e;
}

export default function ContactForm() {
  const [interest, setInterest] = useState<string>(contact.enquiries[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return;
    const data = Object.fromEntries(
      (["firstName", "lastName", "email", "phone", "message"] as Field[]).map((k) => [k, String(fd.get(k) ?? "")]),
    ) as Record<Field, string>;

    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const result = await submitToWeb3Forms({
      subject: `New enquiry: ${interest}`,
      from_name: `${data.firstName} ${data.lastName}`,
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      interest,
      message: data.message,
    });
    if (result.ok) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setServerMessage(result.message);
    }
  }

  const fieldProps = (name: Field) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors((prev) => ({ ...prev, [name]: undefined })),
    className: "field",
  });

  const error = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-[0.85rem] text-maroon">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-start gap-5"
            role="status"
          >
            <span className="grid size-14 place-items-center rounded-full bg-sage text-ivory">
              <Check className="size-6" aria-hidden />
            </span>
            <h3 className="title text-ink">Thank you, your message is on its way.</h3>
            <p className="text-sage-2">Maitreya’s team will reply soon. With love from Ubud.</p>
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost">
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-[clamp(1rem,2.4vh,1.6rem)]"
          >
            <fieldset>
              <legend className="caps mb-3 text-xs text-sage-2">I’m interested in</legend>
              <div className="flex flex-wrap gap-2">
                {contact.enquiries.map((opt) => (
                  <label
                    key={opt}
                    className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[0.92rem] transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-maroon ${
                      interest === opt
                        ? "border-sage bg-sage text-ivory"
                        : "border-sage/30 text-ink hover:border-sage"
                    }`}
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={opt}
                      checked={interest === opt}
                      onChange={() => setInterest(opt)}
                      className="sr-only"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-[clamp(1rem,2.4vh,1.6rem)] sm:grid-cols-2 sm:gap-x-8">
              <div>
                <label htmlFor="firstName" className="caps block text-xs text-sage-2">
                  First name *
                </label>
                <input {...fieldProps("firstName")} autoComplete="given-name" placeholder="Anna…" />
                {error("firstName")}
              </div>
              <div>
                <label htmlFor="lastName" className="caps block text-xs text-sage-2">
                  Last name *
                </label>
                <input {...fieldProps("lastName")} autoComplete="family-name" placeholder="Rossi…" />
                {error("lastName")}
              </div>
              <div>
                <label htmlFor="email" className="caps block text-xs text-sage-2">
                  Email *
                </label>
                <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="you@example.com…" />
                {error("email")}
              </div>
              <div>
                <label htmlFor="phone" className="caps block text-xs text-sage-2">
                  Phone (optional)
                </label>
                <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+62 812 3456 7890…" />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="caps block text-xs text-sage-2">
                Message *
              </label>
              <textarea {...fieldProps("message")} rows={4} className="field resize-none lg:h-[clamp(4.5rem,13vh,8rem)]" placeholder="What are you looking for…" />
              {error("message")}
            </div>

            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" disabled={status === "sending"} className="btn btn-solid min-w-48 disabled:opacity-70">
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
                  </>
                ) : (
                  <>
                    Send message <ArrowRight className="size-4" aria-hidden />
                  </>
                )}
              </button>
              <p className="text-[0.92rem] text-sage-2" role={status === "error" ? "alert" : undefined}>
                {status === "error" ? (
                  <span className="text-maroon">
                    {serverMessage}{" "}
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="underline">
                      Open WhatsApp
                    </a>
                  </span>
                ) : (
                  "* Required. Prefer chat? Message us on WhatsApp anytime."
                )}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
