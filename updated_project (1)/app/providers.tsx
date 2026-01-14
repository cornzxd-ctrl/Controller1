"use client";

import { ReactNode } from "react";
import AppShell from "@/app/AppShell";

import { UIProvider } from "@/context/UIContext";
import { BusinessProfileProvider } from "@/context/BusinessProfileContext";
import { QuoteProvider } from "@/context/QuoteContext";
import { ControllerProvider } from "@/context/ControllerContext";
import { UIControllerProvider } from "@/context/UIControllerContext";

import { EditableProvider } from "@/components/edit/EditableContext";
import GlobalEditableOverlay from "@/components/edit/GlobalEditableOverlay";
import ErrorBoundary from "@/components/ErrorBoundary";

import { BuilderProvider } from "@/context/BuilderContext"; // include if builder uses it

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <ControllerProvider>
        <UIControllerProvider>
          <UIProvider>
            <BuilderProvider>
              <BusinessProfileProvider>
                <QuoteProvider>
                  <EditableProvider>
                    <GlobalEditableOverlay />
                    <AppShell>{children}</AppShell>
                  </EditableProvider>
                </QuoteProvider>
              </BusinessProfileProvider>
            </BuilderProvider>
          </UIProvider>
        </UIControllerProvider>
      </ControllerProvider>
    </ErrorBoundary>
  );
}
