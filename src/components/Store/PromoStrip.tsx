"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import Link from "next/link";
import Image from "@/components/Common/BrandedImage";
import { shopPath } from "@/lib/routes";

const heroSlides = [
  {
    desktop: "/images/hero/desktop/h1.webp",
    mobile: "/images/hero/mobile/h1-mobile.webp",
    eyebrow: "Vintage audio",
    title: "New vintage pieces, ready to shop",
  },
  {
    desktop: "/images/hero/desktop/h2.webp",
    mobile: "/images/hero/mobile/m3.webp",
    eyebrow: "Curated listening",
    title: "Classic equipment, carefully selected",
  },
  {
    desktop: "/images/hero/desktop/h3.webp",
    mobile: "/images/hero/mobile/m3.webp",
    eyebrow: "Explore vinyl",
    title: "Records worth keeping",
  },
  {
    desktop: "/images/hero/desktop/h4.webp",
    mobile: "/images/hero/mobile/m4.webp",
    eyebrow: "Turntables & hi-fi",
    title: "Bring your listening room to life",
  },
  {
    desktop: "/images/hero/desktop/h5.webp",
    mobile: "/images/hero/mobile/m4.webp",
    eyebrow: "Vintage finds",
    title: "Discover character in every format",
  },
] as const;

const PromoStrip = () => {
  const paginationRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <section aria-label="Featured promotion" className="pt-2 sm:pt-3">
      <div className="mx-auto w-full max-w-[1170px] px-4 sm:px-8 xl:px-0">
          <div className="relative isolate overflow-hidden rounded-md sm:rounded-none">
            <Swiper
              effect="fade"
              fadeEffect={{ crossFade: true }}
              speed={reduceMotion ? 0 : 900}
              autoplay={reduceMotion ? false : { delay: 6000, disableOnInteraction: false }}
              pagination={{ clickable: true, el: paginationRef.current }}
              onBeforeInit={(swiper: SwiperType) => {
                if (typeof swiper.params.pagination === "object" && paginationRef.current) {
                  swiper.params.pagination.el = paginationRef.current;
                }
              }}
              modules={[Autoplay, EffectFade, Pagination]}
              className="hero-asset-carousel"
            >
              {heroSlides.map((slide, index) => (
                <SwiperSlide key={slide.desktop}>
                  <div className="relative min-h-[172px] overflow-hidden sm:min-h-[160px] md:min-h-[176px] lg:min-h-[380px] xl:min-h-[420px] 2xl:min-h-[460px]">
                    <Image
                      src={slide.desktop}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1170px) 100vw, 1170px"
                      className="hidden object-cover md:block"
                    />
                    <Image
                      src={slide.mobile}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="100vw"
                      className="object-cover md:hidden"
                    />
                    <div className="absolute inset-0 bg-brand-ink/30" />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/55 to-brand-ink/15" />

                    <div className="relative z-10 flex min-h-[172px] items-end px-4 py-5 sm:min-h-[160px] sm:items-center sm:px-6 sm:py-5 md:min-h-[176px] lg:min-h-[380px] lg:px-10 lg:py-10 xl:min-h-[420px] 2xl:min-h-[460px]">
                      <div className="min-w-0 flex-1">
                        <p className="mb-2 flex items-center gap-2 type-label text-brand-gold">
                          <span className="inline-block h-px w-5 shrink-0 bg-brand-gold" aria-hidden="true" />
                          {slide.eyebrow}
                        </p>
                        <h2 className="type-section mb-3 max-w-[15rem] text-[#f5efe7] sm:max-w-sm md:max-w-md lg:max-w-[38rem] lg:text-[clamp(2.25rem,3.5vw,3.25rem)]">
                          {slide.title}
                        </h2>
                        <Link
                          href={`${shopPath}?sort=newest`}
                          className="inline-flex min-h-10 items-center bg-brand-cream px-4 py-2.5 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                        >
                          Shop New Arrivals
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="absolute bottom-3 left-4 z-30 md:left-6 lg:bottom-5 lg:left-10">
              <div ref={paginationRef} className="hero-carousel-pagination" />
            </div>
          </div>
        </div>
    </section>
  );
};

export default PromoStrip;
