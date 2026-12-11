"use client";

import { useRef, useState } from "react";

export function useDoubleTapLike(liked: boolean, onLike: () => void) {
  const [heartKey, setHeartKey] = useState(0);
  const lastTap = useRef(0);

  const trigger = () => {
    setHeartKey((k) => k + 1);
    if (!liked) onLike();
  };

  return {
    heartKey,
    handlers: {
      onDoubleClick: trigger,
      onTouchEnd: () => {
        const now = Date.now();
        if (now - lastTap.current < 300) trigger();
        lastTap.current = now;
      },
    },
  };
}
