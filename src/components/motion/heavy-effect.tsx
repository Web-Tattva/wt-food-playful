"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { LottieKind } from "./effects/lottie-player";
import { useMotionSettings } from "./motion-provider";

const EFFECTS = {
  lottie: dynamic(() => import("./effects/lottie-player").then((m) => m.LottiePlayer), {
    ssr: false,
  }),
};

type EffectProps = {
  lottie: { kind: LottieKind; loop?: boolean; className?: string };
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
};

/**
 * Gate for heavy effects (Lottie, 3D, video...).
 * Renders `poster` immediately on the server; lazy-loads the effect only when
 * `features.lite` is off, `prefers-reduced-motion` is off, `saveData` is off,
 * and the container is near the viewport.
 */
export function HeavyEffect<K extends keyof typeof EFFECTS>({
  effect,
  props,
  poster,
  className,
}: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lite]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className}>
      {enabled ? <Effect {...props} /> : poster}
    </div>
  );
}
