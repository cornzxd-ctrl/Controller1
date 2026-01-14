"use client";

import { ReactNode } from "react";
import { useUIController } from "@/context/UIControllerContext";

export default function ExperienceFrame({ children }: { children: ReactNode }) {
  const { ui } = useUIController();

  const widthClass =
    ui.layoutMode === "compact"
      ? "max-w-2xl"
      : ui.layoutMode === "pro"
      ? "max-w-5xl"
      : ui.layoutMode === "luxury"
      ? "max-w-5xl"
      : "max-w-3xl";

  const motionClass = ui.animations ? "transition-all duration-300" : "";

  const shadowClass =
    ui.shadow === "off" ? "" : ui.shadow === "strong" ? "shadow-xl" : "shadow-sm";

  const cardBorder =
    ui.cardStyle === "outlined" ? "border border-black/10" : "border border-black/10";

  const fontFamilyCss =
    ui.fontFamily === "system"
      ? "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif"
      : ui.fontFamily === "serif"
      ? "ui-serif, Georgia, Cambria, Times New Roman, serif"
      : ui.fontFamily === "mono"
      ? "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
      : "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";

  // CSS variables = “design tokens”
  const styleVars: React.CSSProperties = {
    backgroundColor: ui.screenBg,
    color: ui.textColor,

    // tokens (used by children if they opt-in)
    ["--qq-surface" as any]: ui.surfaceBg,
    ["--qq-text" as any]: ui.textColor,
    ["--qq-muted" as any]: ui.mutedTextColor,
    ["--qq-accent" as any]: ui.accentColor,

    ["--qq-radius" as any]: `${ui.cardRadius}px`,
    ["--qq-pad" as any]: `${ui.cardPadding}px`,
    ["--qq-font" as any]: fontFamilyCss,
    ["--qq-base" as any]: `${ui.baseFontSize}px`,
    ["--qq-hscale" as any]: String(ui.headingScale),
  };

  return (
    <div className={`rounded-xl ${motionClass}`} style={styleVars}>
      <div
        className={`rounded-xl ${shadowClass} ${cardBorder}`}
        style={{
          backgroundColor: "var(--qq-surface)",
          borderRadius: "var(--qq-radius)",
          fontFamily: "var(--qq-font)",
          fontSize: "var(--qq-base)",
        }}
      >
        <div
          className="px-4 py-3 flex items-center justify-between"
          style={{
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <div className="text-sm font-semibold">Live Preview</div>

          <div className="text-xs opacity-80 flex gap-2">
            <span className="px-2 py-1 rounded border border-black/10">
              layout: {ui.layoutMode}
            </span>
            <span className="px-2 py-1 rounded border border-black/10">
              theme: {ui.theme}
            </span>
            <span className="px-2 py-1 rounded border border-black/10">
              interaction: {ui.interaction}
            </span>
          </div>
        </div>

        <div style={{ padding: "var(--qq-pad)" }}>
          <div className={`${widthClass} mx-auto`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
