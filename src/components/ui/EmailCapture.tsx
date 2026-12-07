"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle"
  );

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const showInvalid = touched && email.trim().length > 0 && !valid;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setStatus("saving");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          tool: "newsletter",
          source: "Site footer",
        }),
      });
      setStatus(r.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-solar-gold mb-2">
          Stay in signal
        </p>
        <p className="text-sm text-mute max-w-[40ch] leading-relaxed">
          One email when I ship something worth your time — a new tool, a new
          piece of writing. No spam, no noise.
        </p>
      </div>

      {status === "done" ? (
        <p role="status" className="text-sm font-mono text-electric-teal md:text-right">
          You&apos;re in. Talk soon.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="you@email.com"
              aria-label="Email address"
              aria-invalid={showInvalid || status === "error" ? true : undefined}
              aria-describedby={showInvalid ? "email-error" : undefined}
              className={cn(
                "w-full bg-surface border rounded-xl px-4 py-3 text-warm-off-white placeholder:text-mute/60 transition-colors text-sm",
                showInvalid
                  ? "border-red-400/70"
                  : "border-line focus:border-solar-gold/50",
              )}
            />
            {showInvalid && (
              <p id="email-error" role="alert" className="mt-2 text-xs text-red-400">
                That address is missing something. Check the format.
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={status === "saving" || !valid}
            className="bg-solar-gold text-foundation font-display font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap text-sm self-start"
          >
            {status === "saving" ? "Saving..." : "Keep me posted"}
          </button>
        </form>
      )}
      {status === "error" && (
        <p role="alert" className="text-xs text-red-400 md:text-right">
          Couldn&apos;t save. Try again in a moment.
        </p>
      )}
    </div>
  );
}
