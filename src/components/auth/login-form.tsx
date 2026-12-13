"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, MailCheck, TriangleAlert } from "lucide-react";
import {
  loginAction,
  requestPasswordResetAction,
  resendConfirmationAction,
  type AuthState,
} from "@/app/actions/auth";
import { GoogleButton, OrDivider } from "@/components/auth/google-button";

const INITIAL: AuthState = { status: "idle" };

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, INITIAL);
  const [resendState, resendAction, resendPending] = useActionState(resendConfirmationAction, INITIAL);
  const [resetState, resetAction, resetPending] = useActionState(requestPasswordResetAction, INITIAL);
  // A forgotten password used to be a dead end: the reset server action existed
  // but nothing on the form reached it.
  const [resetOpen, setResetOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Both secondary actions are dispatched by hand: a <form> inside the sign-in
  // <form> is invalid HTML, and the browser silently drops the inner one. They
  // still need a transition so `pending` updates while the action runs.
  const requestReset = () => {
    const data = new FormData();
    data.set("email", resetEmail);
    startTransition(() => resetAction(data));
  };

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
            <button
              type="button"
              onClick={() => {
                const data = new FormData();
                data.set("email", state.email ?? "");
                startTransition(() => resendAction(data));
              }}
              className="inline-flex items-center gap-1.5 rounded border border-gold/40 px-2.5 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold/10 disabled:opacity-60"
              disabled={resendPending}
            >
              {resendPending ? (
                <Loader2 size={12} className="animate-spin" aria-hidden />
              ) : (
                <MailCheck size={12} aria-hidden />
              )}
              {resendPending ? "Sending…" : "Resend activation mail"}
            </button>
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
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <label htmlFor="password" className="hud-label block">
              Password
            </label>
            <button
              type="button"
              onClick={() => setResetOpen((open) => !open)}
              aria-expanded={resetOpen}
              className="text-[0.66rem] uppercase tracking-[0.14em] text-cyan/80 transition-colors hover:text-cyan"
            >
              Forgot?
            </button>
          </div>
          {/* The eye button sits inside the field's right edge, so revealing what
              you typed does not cost a whole extra row. */}
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Your password"
              className={`field !pr-11 ${state.fields?.password ? "field-invalid" : ""}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((shown) => !shown)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-faint transition-colors hover:text-cyan"
            >
              {showPassword ? <EyeOff size={14} aria-hidden /> : <Eye size={14} aria-hidden />}
            </button>
          </div>
        </div>

        {resetOpen ? (
          <div className="rounded-lg border border-line/60 bg-black/25 p-3">
            <p className="hud-label mb-2">Reset your password</p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                autoComplete="email"
                value={resetEmail}
                onChange={(event) => setResetEmail(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    requestReset();
                  }
                }}
                placeholder="hunter@example.com"
                aria-label="Email for password reset"
                className="field min-w-0 flex-1 !py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={requestReset}
                disabled={resetPending || resetEmail.trim().length === 0}
                className="btn btn-ghost shrink-0 whitespace-nowrap px-3 py-2 text-[0.62rem]"
              >
                {resetPending ? <Loader2 size={12} className="animate-spin" aria-hidden /> : null}
                {resetPending ? "Sending…" : "Send link"}
              </button>
            </div>
            {resetState.message ? (
              <p
                className={`mt-2 text-[0.68rem] ${resetState.status === "success" ? "text-mint" : "text-ember"}`}
                role="status"
              >
                {resetState.message}
              </p>
            ) : null}
          </div>
        ) : null}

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
