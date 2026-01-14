// app/builder/layout.tsx
import type { ReactNode } from "react";

export default function BuilderLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-3 space-y-4">
            {/* Builder navigation / step list / status */}
            <div className="rounded border p-4">
              <div className="text-sm font-semibold">Builder</div>
              <div className="mt-2 text-sm text-gray-600">
                Steps, progress, sections, etc.
              </div>
            </div>

            {/* Optional: tips/help card */}
            <div className="rounded border p-4 text-sm text-gray-600">
              Tip: Fill in your business profile first.
            </div>
          </aside>

          <main className="col-span-12 md:col-span-9">
            <div className="rounded border p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
