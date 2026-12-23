"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus } from "./openStatus";

const REFRESH_MS = 60_000;

/**
 * Live open/closed status.
 *
 * It returns `null` on the server and during the first client render. The value
 * depends on the visitor's clock, so computing it while rendering would make the
 * server HTML differ from the client's first render and trigger a hydration
 * mismatch. Components therefore render a neutral placeholder until the effect
 * below has run once in the browser.
 */
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(function startClock() {
    function update() {
      setStatus(getOpenStatus(new Date()));
    }
    update();
    const id = window.setInterval(update, REFRESH_MS);
    return function stopClock() {
      window.clearInterval(id);
    };
  }, []);

  return status;
}
