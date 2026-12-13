import { PublicHeader } from "@/components/app/public-header";

export const dynamic = "force-dynamic";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <PublicHeader />
      <main className="mx-auto w-full max-w-[82rem] px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      <footer className="border-t border-white/[0.06] px-4 py-6 sm:px-6">
        <p className="mx-auto max-w-[82rem] text-[0.62rem] text-faint">
          Public hunter records show study statistics only — never email addresses or private notes.
        </p>
      </footer>
    </div>
  );
}
