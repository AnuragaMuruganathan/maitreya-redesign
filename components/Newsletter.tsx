"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { footer } from "@/lib/content";
import { submitToWeb3Forms } from "@/lib/web3forms";

export default function Newsletter() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email.");
      return;
    }
    setStatus("sending");
    const result = await submitToWeb3Forms({ subject: "Newsletter subscription", email });
    if (result.ok) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="text-[1.15rem] leading-snug">
        {footer.newsletter}
      </label>
      <div className="flex border-b border-ivory/40 focus-within:border-ivory">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com…"
          spellCheck={false}
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby="newsletter-status"
          className="min-w-0 flex-1 bg-transparent py-3 text-ivory placeholder:text-ivory/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label="Subscribe"
          className="grid size-11 shrink-0 cursor-pointer place-items-center transition-transform hover:translate-x-1"
        >
          {status === "sending" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : status === "sent" ? (
            <Check className="size-4" aria-hidden />
          ) : (
            <ArrowRight className="size-4" aria-hidden />
          )}
        </button>
      </div>
      <p id="newsletter-status" aria-live="polite" className="min-h-5 text-[0.85rem] text-mist">
        {status === "sent" ? "Subscribed. See you in Bali." : status === "error" ? message : ""}
      </p>
    </form>
  );
}
