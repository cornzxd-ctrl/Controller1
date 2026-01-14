"use client";

import { useUIController } from "@/context/UIControllerContext";

export default function ThemeController() {
  const { ui, setTheme } = useUIController();

  return (
    <div className="space-y-2">
      <div className="text-sm font-semibold">Theme</div>
      <div className="flex gap-2 flex-wrap">
        {(["light", "dark", "brand"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            className={`px-3 py-2 rounded border text-sm hover:bg-gray-50 ${
              ui.theme === t ? "bg-black text-white border-black" : "bg-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

