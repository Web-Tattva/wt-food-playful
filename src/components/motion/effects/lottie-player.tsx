"use client";

import { LottieLight } from "lottie-react";

import sprinklesData from "../lottie/sprinkles.json";
import steamData from "../lottie/steam.json";

export type LottieKind = "steam" | "sprinkles";

const ANIMATIONS: Record<LottieKind, Record<string, unknown>> = {
  steam: steamData,
  sprinkles: sprinklesData,
};

export function LottiePlayer({
  kind,
  loop = true,
  className,
}: {
  kind: LottieKind;
  loop?: boolean;
  className?: string;
}) {
  return (
    <LottieLight
      src={ANIMATIONS[kind]}
      loop={loop}
      autoplay
      aria-hidden="true"
      className={className}
    />
  );
}
