"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
});

function HeroFallback() {
  return (
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent-subtle/20 to-transparent" aria-hidden="true" />
  );
}

export default function HeroBackground() {
  return (
    <Suspense fallback={<HeroFallback />}>
      <HeroScene />
    </Suspense>
  );
}
