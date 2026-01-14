"use client";

import { useUIController } from "@/context/UIControllerContext";

export default function BehaviorController() {
  const { ui, setInteraction, setAnimations, setRememberSettings } = useUIController();

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-semibold">Interaction</div>
        <div className="flex gap-2 flex-wrap">
          {(["step-form", "single", "chat"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setInteraction(m)}
              className={`px-3 py-2 rounded border text-sm hover:bg-gray-50 ${
                ui.interaction === m ? "bg-black text-white border-black" : "bg-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setAnimations(!ui.animations)}
          className={`px-3 py-2 rounded border text-sm ${ui.animations ? "bg-black text-white" : "bg-white"}`}
        >
          Animations: {ui.animations ? "ON" : "OFF"}
        </button>
        <button
          type="button"
          onClick={() => setRememberSettings(!ui.rememberSettings)}
          className={`px-3 py-2 rounded border text-sm ${ui.rememberSettings ? "bg-black text-white" : "bg-white"}`}
        >
          Remember: {ui.rememberSettings ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
}

