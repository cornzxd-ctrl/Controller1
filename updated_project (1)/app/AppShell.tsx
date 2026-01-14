"use client";

import { useUI } from "@/context/UIContext";
import { useUIController } from "@/context/UIControllerContext";
import { usePathname } from "next/navigation";
import Link from "next/link";

function AppLayout({ children }: { children: React.ReactNode }) {
  const { goBack, goNext } = useUI();
  // mount the remote UI controller so its CSS vars are available app-wide
  useUIController();
  const pathname = usePathname();

  const isBuilder = pathname.startsWith("/builder");
  const showFooterNav = isBuilder;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--qq-screen)", color: "var(--qq-text)" }}
    >
      <header
        className="w-full border-b px-6 py-4 flex items-center justify-between"
        style={{ background: "var(--qq-surface)", borderColor: "rgba(0,0,0,0.08)" }}
      >
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">Quote Builder</h1>

          <nav className="text-sm flex items-center gap-3">
            <Link className="underline-offset-2 hover:underline" href="/builder">
              Builder
            </Link>
            <Link className="underline-offset-2 hover:underline" href="/designer">
              Designer (Preview)
            </Link>
            <Link className="underline-offset-2 hover:underline" href="/controller">
              Controller
            </Link>
          </nav>
        </div>

        {isBuilder && (
          <button
            className="text-sm border px-3 py-1 rounded"
            style={{ background: "transparent", borderColor: "rgba(0,0,0,0.15)" }}
            onClick={() => window.location.reload()}
          >
            Reset Builder
          </button>
        )}
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-6">
        {children}
      </main>

      {showFooterNav && (
        <footer
          className="w-full border-t px-6 py-4 flex justify-between"
          style={{ background: "var(--qq-surface)", borderColor: "rgba(0,0,0,0.08)" }}
        >
          <button
            onClick={goBack}
            className="px-4 py-2 border rounded"
            style={{ background: "transparent", borderColor: "rgba(0,0,0,0.15)" }}
          >
            Back
          </button>

          <button
            onClick={goNext}
            className="px-4 py-2 text-white rounded"
            style={{ background: "var(--qq-accent)" }}
          >
            Continue
          </button>
        </footer>
      )}
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return <AppLayout>{children}</AppLayout>;
}
