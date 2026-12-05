"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * One Lenis instance for the whole document. The official React adapter owns
 * the requestAnimationFrame loop, cleanup, resize handling and reduced-motion
 * support, so there is no second animation loop to keep in sync.
 */
export function LenisScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
        anchors: { offset: 0 },
        autoRaf: true,
        autoToggle: true,
        overscroll: true,
        respectReducedMotion: true,
        stopInertiaOnNavigate: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
