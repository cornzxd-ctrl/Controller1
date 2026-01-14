"use client";

import React, { createContext, useContext, useState, useRef } from "react";

export type EditableItem = {
  id: string;
  element: HTMLElement;
  x: number;
  y: number;
};

type EditableContextType = {
  editMode: boolean;
  toggleEditMode: () => void;

  selectedId: string | null;
  selectItem: (id: string | null) => void;

  registerEditable: (id: string, element: HTMLElement) => void;
  unregisterEditable: (id: string) => void;

  updatePosition: (id: string, x: number, y: number) => void;
  items: Record<string, EditableItem>;
};

const EditableContext = createContext<EditableContextType | null>(null);

export function EditableProvider({ children }: { children: React.ReactNode }) {
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const itemsRef = useRef<Record<string, EditableItem>>({});

  const toggleEditMode = () => {
    setEditMode(prev => !prev);
    setSelectedId(null);
  };

  const registerEditable = (id: string, element: HTMLElement) => {
    if (!itemsRef.current[id]) {
      itemsRef.current[id] = {
        id,
        element,
        x: parseInt(element.style.left || "0"),
        y: parseInt(element.style.top || "0"),
      };
    }
  };

  const unregisterEditable = (id: string) => {
    delete itemsRef.current[id];
  };

  const selectItem = (id: string | null) => setSelectedId(id);

  const updatePosition = (id: string, x: number, y: number) => {
    const item = itemsRef.current[id];
    if (!item) return;

    item.x = x;
    item.y = y;
    item.element.style.position = "absolute";
    item.element.style.left = `${x}px`;
    item.element.style.top = `${y}px`;
  };

  return (
    <EditableContext.Provider
      value={{
        editMode,
        toggleEditMode,
        selectedId,
        selectItem,
        registerEditable,
        unregisterEditable,
        updatePosition,
        items: itemsRef.current,
      }}
    >
      {children}
    </EditableContext.Provider>
  );
}

export const useEditable = () => {
  const ctx = useContext(EditableContext);
  if (!ctx) throw new Error("useEditable must be used inside EditableProvider");
  return ctx;
};
