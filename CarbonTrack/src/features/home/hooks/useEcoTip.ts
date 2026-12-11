"use client";

import { useEffect, useState } from "react";
import { ECO_TIPS } from "../constants/ecoTips";

const SLOT_MS = 30 * 60_000;

function slotIndex(d = new Date()): number {
  const localMs = d.getTime() - d.getTimezoneOffset() * 60_000;
  return Math.floor(localMs / SLOT_MS);
}

export function useEcoTip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let lastSlot = -1;
    const check = () => {
      const slot = slotIndex();
      if (slot !== lastSlot) {
        lastSlot = slot;
        setIndex(slot % ECO_TIPS.length);
      }
    };
    check();
    const timer = setInterval(check, 15_000);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("focus", check);
    };
  }, []);

  return {
    tip: ECO_TIPS[index],
    position: index + 1,
    total: ECO_TIPS.length,
    next: () => setIndex((i) => (i + 1) % ECO_TIPS.length),
  };
}
