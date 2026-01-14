"use client";

import { useUIController } from "@/context/UIControllerContext";

export default function LayoutController() {
  const { ui, setLayoutMode } = useUIController();

  return (
    <div className="space-y-2">
      <div className="text-sm font-semibold">Layout</div>
      <div className="flex gap-2 flex-wrap">
        {(["simple", "compact", "pro", "luxury"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setLayoutMode(m)}
            className={`px-3 py-2 rounded border text-sm hover:bg-gray-50 ${
              ui.layoutMode === m ? "bg-black text-white border-black" : "bg-white"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}
