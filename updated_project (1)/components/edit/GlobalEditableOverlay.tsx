"use client";

import { useEditable } from "./EditableContext";
import { useController } from "@/context/ControllerContext";
import { usePathname } from "next/navigation";

export default function GlobalEditableOverlay() {
  const { editMode, toggleEditMode, selectedId, updatePosition, items } =
    useEditable();

  const { controllerEnabled } = useController();
  const pathname = usePathname();

  // ⛔ If controller is OFF, hide
  if (!controllerEnabled) return null;

  // ⛔ OPTIONAL — only block controller on SPECIFIC pages
  // if (pathname === "/builder/final-preview") return null;

  const moveSelected = (dx: number, dy: number) => {
    if (!selectedId) return;
    const item = items[selectedId];
    if (!item) return;

    updatePosition(selectedId, item.x + dx, item.y + dy);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      <div className="bg-gray-900 text-white rounded-xl shadow-2xl px-4 py-3 w-64 border border-gray-700">
        <h3 className="font-bold text-sm mb-2">Edit Controller</h3>

        <div className="mb-3 text-xs text-gray-400">
          Mode: {editMode ? "Editing Enabled" : "Viewing"}
        </div>

        <button
          onClick={toggleEditMode}
          className="w-full mb-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm"
        >
          {editMode ? "Disable Edit Mode" : "Enable Edit Mode"}
        </button>

        <div className="text-xs mb-2">
          Selected:
          <span className="text-green-400 ml-1">
            {selectedId ?? "None"}
          </span>
        </div>

        {selectedId && (
          <div className="grid grid-cols-3 gap-1 text-xs">
            <button onClick={() => moveSelected(0, -10)} className="bg-gray-700 rounded py-1">Up</button>
            <button onClick={() => moveSelected(-10, 0)} className="bg-gray-700 rounded py-1">Left</button>
            <button onClick={() => moveSelected(10, 0)} className="bg-gray-700 rounded py-1">Right</button>
            <button
              onClick={() => moveSelected(0, 10)}
              className="bg-gray-700 rounded py-1 col-span-3"
            >
              Down
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
