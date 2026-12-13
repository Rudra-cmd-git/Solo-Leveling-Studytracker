import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Auth callback for email confirmation links and password recovery.
 * Supports both the PKCE `code` flow and the `token_hash` OTP flow.
 */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const nextParam = url.searchParams.get("next") ?? "/awakening";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/awakening";

  if (!isSupabaseConfigured) {
    return NextResponse.redirect(new URL("/login?error=not_configured", url.origin));
  }

  const supabase = await createServerSupabase();

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
    return failed(url, "oauth_callback_failed", error.message);
  }

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as "signup" | "email" | "recovery" | "invite" | "email_change",
    });
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
    return failed(url, "link_expired", error.message);
  }

  return failed(url, "link_expired", "the link carried no code");
}

/** Back to the sign-in form with a reason the page can actually display. */
function failed(url: URL, error: string, description: string): NextResponse {
  const target = new URL("/login", url.origin);
  target.searchParams.set("error", error);
  target.searchParams.set("error_description", description.slice(0, 180));
  return NextResponse.redirect(target);
}
