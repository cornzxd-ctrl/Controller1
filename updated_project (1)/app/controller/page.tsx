"use client";

import Link from "next/link";
import { useController } from "@/context/ControllerContext";
import { useUIController } from "@/context/UIControllerContext";
import ExperienceFrame from "@/components/designer/ExperienceFrame";
import { useState } from "react";

function Card({
  title,
  children,
  right,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="border rounded-xl p-4 bg-white space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="font-semibold">{title}</div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      {children}
    </div>
  );
}

function Row({
  label,
  hint,
  right,
}: {
  label: string;
  hint?: string;
  right: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1">
        <div className="font-medium">{label}</div>
        {hint ? <div className="text-sm text-gray-600">{hint}</div> : null}
      </div>
      <div className="shrink-0">{right}</div>
    </div>
  );
}

function ColorRow({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Row
      label={label}
      hint={hint}
      right={
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-12"
          />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border rounded px-2 py-2 text-sm w-28"
          />
        </div>
      }
    />
  );
}

function RangeRow({
  label,
  hint,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <Row
      label={label}
      hint={hint}
      right={
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
          />
          <div className="text-sm w-12 text-right tabular-nums">
            {value}
            {suffix ?? ""}
          </div>
        </div>
      }
    />
  );
}

export default function ControllerPage() {
  const { controllerEnabled, enable, disable, toggle } = useController();
  const { ui, updateUI, setTheme, setLayoutMode, setInteraction, setAnimations, setRememberSettings, reset, applyPreset } =
    useUIController();

  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Controller (Remote)</h1>
          <p className="text-gray-600">
            Build the full customer experience from your phone: theme, layout, interaction,
            and advanced design controls.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/designer" className="px-3 py-2 border rounded hover:bg-gray-50 text-sm">
            Open Designer →
          </Link>
          <button
            type="button"
            onClick={reset}
            className="px-3 py-2 border rounded hover:bg-gray-50 text-sm"
            title="Reset UI controller settings to defaults"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Quick Presets */}
      <Card title="Presets (one-tap)">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="px-3 py-2 border rounded text-sm hover:bg-gray-50" onClick={() => applyPreset("clean")}>
            Clean
          </button>
          <button type="button" className="px-3 py-2 border rounded text-sm hover:bg-gray-50" onClick={() => applyPreset("darkPro")}>
            Dark Pro
          </button>
          <button type="button" className="px-3 py-2 border rounded text-sm hover:bg-gray-50" onClick={() => applyPreset("brandBold")}>
            Brand Bold
          </button>
        </div>
      </Card>

      {/* Enable/Disable */}
      <Card
        title="Controller Enable"
        right={
          <button
            type="button"
            onClick={toggle}
            className={`px-3 py-2 rounded border text-sm ${
              controllerEnabled ? "bg-green-600 text-white border-green-700" : "bg-gray-50"
            }`}
          >
            {controllerEnabled ? "Enabled" : "Disabled"}
          </button>
        }
      >
        <Row
          label="Status"
          hint="Designer forces ON; Builder forces OFF. This flag will matter later for customer-facing output."
          right={
            <div className="flex gap-2">
              <button type="button" onClick={enable} className="px-3 py-2 rounded border text-sm hover:bg-gray-50">
                Enable
              </button>
              <button type="button" onClick={disable} className="px-3 py-2 rounded border text-sm hover:bg-gray-50">
                Disable
              </button>
            </div>
          }
        />

        <div className={`text-sm p-3 rounded border ${controllerEnabled ? "bg-green-50 border-green-300 text-green-800" : "bg-red-50 border-red-300 text-red-800"}`}>
          Controller is currently: <b>{controllerEnabled ? "ACTIVE" : "INACTIVE"}</b>
        </div>
      </Card>

      {/* Basic Settings */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card title="Theme">
          <Row
            label="Theme"
            hint="Quick semantic theme setting."
            right={
              <select className="border rounded px-3 py-2 text-sm" value={ui.theme} onChange={(e) => setTheme(e.target.value as any)}>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="brand">Brand</option>
              </select>
            }
          />
        </Card>

        <Card title="Layout">
          <Row
            label="Layout Mode"
            hint="Controls width/density."
            right={
              <select className="border rounded px-3 py-2 text-sm" value={ui.layoutMode} onChange={(e) => setLayoutMode(e.target.value as any)}>
                <option value="simple">Simple</option>
                <option value="compact">Compact</option>
                <option value="pro">Pro</option>
                <option value="luxury">Luxury</option>
              </select>
            }
          />
        </Card>

        <Card title="Interaction">
          <Row
            label="Interaction Mode"
            hint="How customers move through the quote experience."
            right={
              <select className="border rounded px-3 py-2 text-sm" value={ui.interaction} onChange={(e) => setInteraction(e.target.value as any)}>
                <option value="step-form">Step Form</option>
                <option value="single">Single Page</option>
                <option value="chat">Chat</option>
              </select>
            }
          />
        </Card>

        <Card title="Behavior">
          <div className="space-y-4">
            <Row
              label="Animations"
              hint="Subtle transitions."
              right={
                <button type="button" onClick={() => setAnimations(!ui.animations)} className={`px-3 py-2 rounded border text-sm ${ui.animations ? "bg-black text-white" : "bg-gray-50"}`}>
                  {ui.animations ? "ON" : "OFF"}
                </button>
              }
            />

            <Row
              label="Remember Settings"
              hint="Persist in browser (localStorage)."
              right={
                <button type="button" onClick={() => setRememberSettings(!ui.rememberSettings)} className={`px-3 py-2 rounded border text-sm ${ui.rememberSettings ? "bg-black text-white" : "bg-gray-50"}`}>
                  {ui.rememberSettings ? "ON" : "OFF"}
                </button>
              }
            />
          </div>
        </Card>
      </div>

      {/* Advanced */}
      <Card
        title="Advanced (Design Tokens)"
        right={
          <button type="button" className="px-3 py-2 border rounded text-sm hover:bg-gray-50" onClick={() => setShowAdvanced((p) => !p)}>
            {showAdvanced ? "Hide" : "Show"}
          </button>
        }
      >
        {!showAdvanced ? (
          <div className="text-sm text-gray-600">
            Colors, typography, sizing, card styles, shadows, and layout controls.
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="font-semibold">Colors</div>
              <ColorRow label="Screen Background" value={ui.screenBg} onChange={(v) => updateUI({ screenBg: v })} />
              <ColorRow label="Surface / Card Background" value={ui.surfaceBg} onChange={(v) => updateUI({ surfaceBg: v })} />
              <ColorRow label="Text Color" value={ui.textColor} onChange={(v) => updateUI({ textColor: v })} />
              <ColorRow label="Muted Text Color" value={ui.mutedTextColor} onChange={(v) => updateUI({ mutedTextColor: v })} />
              <ColorRow label="Accent Color" value={ui.accentColor} onChange={(v) => updateUI({ accentColor: v })} />
            </div>

            <div className="space-y-3">
              <div className="font-semibold">Typography</div>
              <Row
                label="Font Family"
                right={
                  <select
                    className="border rounded px-3 py-2 text-sm"
                    value={ui.fontFamily}
                    onChange={(e) => updateUI({ fontFamily: e.target.value as any })}
                  >
                    <option value="inter">Inter</option>
                    <option value="system">System</option>
                    <option value="serif">Serif</option>
                    <option value="mono">Mono</option>
                  </select>
                }
              />
              <RangeRow label="Base Text Size" value={ui.baseFontSize} min={12} max={22} step={1} suffix="px" onChange={(v) => updateUI({ baseFontSize: v })} />
              <RangeRow label="Heading Scale" value={ui.headingScale} min={1.0} max={1.4} step={0.05} onChange={(v) => updateUI({ headingScale: Number(v.toFixed(2)) })} />
            </div>

            <div className="space-y-3">
              <div className="font-semibold">Cards & Layout</div>
              <RangeRow label="Card Radius" value={ui.cardRadius} min={0} max={32} step={1} suffix="px" onChange={(v) => updateUI({ cardRadius: v })} />
              <RangeRow label="Card Padding" value={ui.cardPadding} min={8} max={28} step={1} suffix="px" onChange={(v) => updateUI({ cardPadding: v })} />

              <Row
                label="Shadow"
                right={
                  <select className="border rounded px-3 py-2 text-sm" value={ui.shadow} onChange={(e) => updateUI({ shadow: e.target.value as any })}>
                    <option value="off">Off</option>
                    <option value="soft">Soft</option>
                    <option value="strong">Strong</option>
                  </select>
                }
              />

              <Row
                label="Card Style"
                right={
                  <select className="border rounded px-3 py-2 text-sm" value={ui.cardStyle} onChange={(e) => updateUI({ cardStyle: e.target.value as any })}>
                    <option value="filled">Filled</option>
                    <option value="outlined">Outlined</option>
                  </select>
                }
              />

              <Row
                label="Card Layout"
                hint="How service/item cards are arranged."
                right={
                  <select className="border rounded px-3 py-2 text-sm" value={ui.cardLayout} onChange={(e) => updateUI({ cardLayout: e.target.value as any })}>
                    <option value="single">Single Column</option>
                    <option value="grid2">Two Column Grid</option>
                  </select>
                }
              />
            </div>
          </div>
        )}
      </Card>

      {/* Preview */}
      <Card title="Preview">
        <ExperienceFrame>
          <div className="space-y-4">
            <div
              className="border rounded"
              style={{
                background: "var(--qq-surface)",
                borderRadius: "var(--qq-radius)",
                padding: "var(--qq-pad)",
                borderColor: "rgba(0,0,0,0.1)",
              }}
            >
              <div
                style={{
                  fontSize: `calc(var(--qq-base) * var(--qq-hscale))`,
                  fontWeight: 800,
                }}
              >
                Experience Preview
              </div>
              <div style={{ color: "var(--qq-muted)" }}>
                Adjust colors, spacing, fonts, radius, and layout — this is the “remote”.
              </div>

              <div className="mt-4 flex gap-2 flex-wrap">
                <button
                  type="button"
                  style={{
                    background: "var(--qq-accent)",
                    color: "#fff",
                    borderRadius: "calc(var(--qq-radius) - 6px)",
                    padding: "10px 14px",
                    fontWeight: 700,
                  }}
                >
                  Primary Action
                </button>

                <button
                  type="button"
                  style={{
                    background: "transparent",
                    color: "var(--qq-text)",
                    borderRadius: "calc(var(--qq-radius) - 6px)",
                    padding: "10px 14px",
                    border: "1px solid rgba(0,0,0,0.15)",
                    fontWeight: 700,
                  }}
                >
                  Secondary
                </button>
              </div>
            </div>
          </div>
        </ExperienceFrame>

        <div className="text-sm text-gray-600 mt-3">
          Tip: the goal is that the **customer quote output** later will reuse these same tokens.
        </div>
      </Card>
    </div>
  );
}
