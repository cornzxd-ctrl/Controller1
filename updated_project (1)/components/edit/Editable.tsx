"use client";

import { useEditable } from "./EditableContext";
import { useEffect, useRef } from "react";
import { useController } from "@/context/ControllerContext";

export default function Editable({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const {
    editMode,
    registerEditable,
    unregisterEditable,
    selectItem,
    selectedId,
  } = useEditable();

  const { controllerEnabled } = useController();
  const ref = useRef<HTMLDivElement>(null);

  // ✅ Proper register lifecycle
  useEffect(() => {
    if (!ref.current) return;

    if (controllerEnabled) {
      registerEditable(id, ref.current);
      return () => unregisterEditable(id);
    } else {
      unregisterEditable(id);
    }
  }, [controllerEnabled, id]);

  const isActive = controllerEnabled && editMode;

  return (
    <div
      ref={ref}
      onClick={(e) => {
        if (!isActive) return;
        e.stopPropagation();
        selectItem(id);
      }}
      className={`
        relative
        ${isActive ? "cursor-pointer" : ""}
        ${isActive && selectedId === id ? "outline outline-blue-400 outline-2" : ""}
      `}
    >
      {children}
    </div>
  );
}
