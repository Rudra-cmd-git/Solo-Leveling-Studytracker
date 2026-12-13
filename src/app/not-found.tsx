import Link from "next/link";
import { ArrowLeft, Gauge } from "lucide-react";
import { Panel } from "@/components/system/panel";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-16">
      <Panel glow className="p-6 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/8 text-cyan shadow-[inset_0_0_20px_-8px_rgba(74,227,255,0.9)]">
          <Gauge size={18} aria-hidden />
        </span>
        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.28em] text-cyan/80">System · signal lost</p>
        <h1 className="display-sub mt-3 text-[1.7rem] text-text">404 — no such record</h1>
        <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-muted">
          That coordinate is not registered in the System. It may have been deleted, renamed, or set to private.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Link href="/dashboard" className="btn btn-primary px-4 py-2 text-sm">
            Status window
          </Link>
          <Link href="/" className="btn btn-ghost px-4 py-2 text-sm">
            <ArrowLeft size={13} aria-hidden /> Landing page
          </Link>
        </div>
      </Panel>
    </div>
  );
}
