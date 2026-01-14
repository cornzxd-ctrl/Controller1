import type { ReactNode } from "react";

export default function ControllerLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="max-w-3xl mx-auto p-6">{children}</div>;
}
