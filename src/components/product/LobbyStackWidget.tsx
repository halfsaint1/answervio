"use client";

import { useCallback, useEffect, useState } from "react";
import {
  isLobbyStackConfigured,
  lobbyStackEmbedSrc,
  LOBBYSTACK_ORIGIN,
  LOBBYSTACK_WIDGET_KEY,
} from "@/lib/lobbystack";

declare global {
  interface Window {
    LobbyStack?: {
      open: () => void;
      close: () => void;
      toggle: () => void;
    };
  }
}

type LobbyStackWidgetProps = {
  /** Brand colour for the bubble (hex). LobbyStack dashboard settings can override. */
  color?: string;
  position?: "bottom-left" | "bottom-right";
  children: (api: { open: () => void; ready: boolean; configured: boolean; failed: boolean }) => React.ReactNode;
};

const SCRIPT_ID = "lobbystack-embed";

/**
 * Loads the self-hosted LobbyStack embed loader the same way lobbystack.com does
 * (`/embed.js?key=…` plus data-* attributes) and exposes open/ready to the CTA.
 *
 * Injected with `async = false` so `document.currentScript` works inside their loader.
 */
export function LobbyStackWidget({
  color = "#103d34",
  position = "bottom-right",
  children,
}: LobbyStackWidgetProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const configured = isLobbyStackConfigured;

  useEffect(() => {
    if (!configured) return;
    if (window.LobbyStack) {
      queueMicrotask(() => setReady(true));
      return;
    }

    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      const check = window.setInterval(() => {
        if (window.LobbyStack) {
          setReady(true);
          window.clearInterval(check);
        }
      }, 100);
      window.setTimeout(() => {
        window.clearInterval(check);
        if (!window.LobbyStack) setFailed(true);
      }, 8000);
      return () => window.clearInterval(check);
    }

    const src = lobbyStackEmbedSrc();
    if (!src) {
      queueMicrotask(() => setFailed(true));
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = src;
    script.async = false;
    script.defer = true;
    script.setAttribute("data-widget-key", LOBBYSTACK_WIDGET_KEY);
    script.setAttribute("data-base-url", LOBBYSTACK_ORIGIN);
    script.setAttribute("data-color", color);
    script.setAttribute("data-position", position);
    script.setAttribute("data-locale", "en");
    script.onload = () => {
      window.setTimeout(() => {
        if (window.LobbyStack) setReady(true);
        else setFailed(true);
      }, 80);
    };
    script.onerror = () => setFailed(true);
    document.body.appendChild(script);

    return () => {
      // Leave the script and bubble in place across remounts; LobbyStack owns the DOM.
    };
  }, [configured, color, position]);

  const open = useCallback(() => {
    if (window.LobbyStack) {
      window.LobbyStack.open();
      return;
    }
    setFailed(true);
  }, []);

  return <>{children({ open, ready, configured, failed })}</>;
}
