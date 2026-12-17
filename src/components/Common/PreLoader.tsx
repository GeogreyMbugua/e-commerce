"use client";

import Image from "@/components/Common/BrandedImage";
import { useEffect, useState } from "react";

const PreLoader = () => {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Auto-dismiss after 1.5s (within 1.2s–1.8s guardrail)
    const timer = setTimeout(() => setDismissed(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div className="splash-bg fixed inset-0 z-[999999] flex min-h-dvh w-screen items-center justify-center overflow-hidden">
      <div className="relative flex flex-col items-center">
        {/* Hero Centerpiece — Logo framed by proportional turntable platter rings */}
        <div className="relative flex flex-col items-center">
          {/* Platter rings: w-56 h-56 mobile, md:w-64 md:h-64 desktop */}
          <div className="relative flex h-56 w-56 md:h-64 md:w-64 items-center justify-center">
            {/* 1. Outer subtle solid groove (border-brand-charcoal/15) */}
            <div className="absolute inset-0 rounded-full border border-brand-charcoal/15" aria-hidden="true" />

            {/* 2. Slowly rotating dashed cue-track ring (border-dashed border-brand-charcoal/25, spin 40s) */}
            <div
              className="absolute inset-4 rounded-full border-2 border-dashed border-brand-charcoal/25 animate-[spin_40s_linear_infinite]"
              aria-hidden="true"
            />

            {/* 3. Crisp inner accent ring (border-brand-red/35) hugging the logo */}
            <div className="absolute inset-6 rounded-full border border-brand-red/35" aria-hidden="true" />

            {/* Logo — smaller: w-28 (112px) mobile, md:w-36 (144px) desktop */}
            <div className="relative z-10 w-28 md:w-36 aspect-square animate-[logoRise_1s_cubic-bezier(0.22,1,0.36,1)_both]">
              <Image
                src="/images/logo/vintage-one.png"
                alt="AudioVintage"
                fill
                priority
                sizes="(max-width: 767px) 112px, 144px"
                className="object-contain"
              />
            </div>
          </div>

          {/* 5-Color Logo Equalizer */}
          <div className="mt-5 flex h-10 items-end justify-center gap-1">
            <span
              className="equalizer-bar h-full w-1 rounded-t bg-brand-red"
              style={{ animationDelay: "0ms" }}
              aria-hidden="true"
            />
            <span
              className="equalizer-bar h-full w-1 rounded-t bg-brand-amber"
              style={{ animationDelay: "100ms" }}
              aria-hidden="true"
            />
            <span
              className="equalizer-bar h-full w-1 rounded-t bg-brand-gold"
              style={{ animationDelay: "200ms" }}
              aria-hidden="true"
            />
            <span
              className="equalizer-bar h-full w-1 rounded-t bg-brand-green"
              style={{ animationDelay: "300ms" }}
              aria-hidden="true"
            />
            <span
              className="equalizer-bar h-full w-1 rounded-t bg-brand-blue"
              style={{ animationDelay: "400ms" }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Keyframes */}
        <style jsx global>{`
          @keyframes logoRise {
            from {
              opacity: 0;
              transform: translateY(20px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default PreLoader;