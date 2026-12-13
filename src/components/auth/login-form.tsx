"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { Loader2, MailCheck, TriangleAlert } from "lucide-react";
import { loginAction, resendConfirmationAction, type AuthState } from "@/app/actions/auth";
import { GoogleButton, OrDivider } from "@/components/auth/google-button";

const INITIAL: AuthState = { status: "idle" };

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, INITIAL);
  const [resendState, resendAction, resendPending] = useActionState(resendConfirmationAction, INITIAL);

  // Publish the browser's real timezone so day boundaries and streaks follow
  // the hunter's local calendar.
  useEffect(() => {
    const field = document.querySelector<HTMLInputElement>("[data-timezone-field]");
    if (!field) return;
    try {
      field.value = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      field.value = "UTC";
    }
  }, []);

  return (
    <div className="space-y-4">
      <GoogleButton next={next} label="Sign in with Google" />
      <OrDivider />

      <form action={formAction} className="space-y-4" noValidate>
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <input type="hidden" name="timezone" value="UTC" data-timezone-field />

      {state.status === "error" ? (
        <div className="flex items-start gap-2 rounded-lg border border-ember/35 bg-ember/10 px-3 py-2.5 text-xs text-ember">
          <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden />
          <span>{state.message}</span>
        </div>
      ) : null}

      {state.status === "verify" ? (
        <div className="space-y-2.5 rounded-lg border border-gold/35 bg-gold/10 px-3 py-2.5 text-xs text-gold">
          <p className="flex items-start gap-2">
            <TriangleAlert size={14} className="mt-0.5 shrink-0" aria-hidden />
            <span>{state.message}</span>
          </p>
          <form action={resendAction}>
            <input type="hidden" name="email" value={state.email ?? ""} />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded border border-gold/40 px-2.5 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold/10 disabled:opacity-60"
              disabled={resendPending}
            >
              {resendPending ? <Loader2 size={12} className="animate-spin" aria-hidden /> : <MailCheck size={12} aria-hidden />}
              {resendPending ? "Sending…" : "Resend activation mail"}
            </button>
          </form>
        </div>
      ) : null}

      {resendState.status === "success" || resendState.status === "error" ? (
        <p
          className={`text-xs ${resendState.status === "success" ? "text-mint" : "text-ember"}`}
          role="status"
        >
          {resendState.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="email" className="hud-label mb-1.5 block">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="hunter@example.com"
          className={`field ${state.fields?.email ? "field-invalid" : ""}`}
        />
      </div>

      <div>
        <label htmlFor="password" className="hud-label mb-1.5 block">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={`field ${state.fields?.password ? "field-invalid" : ""}`}
        />
      </div>

      <button type="submit" className="btn btn-primary w-full py-2.5" disabled={pending}>
        {pending ? <Loader2 size={15} className="animate-spin" aria-hidden /> : null}
        {pending ? "Verifying…" : "Enter the System"}
      </button>

      <p className="text-center text-xs text-faint">
        Not awakened yet?{" "}
        <Link href="/signup" className="text-cyan hover:underline">
          Register
        </Link>
      </p>
      </form>
    </div>
  );
}
