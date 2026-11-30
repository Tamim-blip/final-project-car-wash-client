"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

// Photos: Pexels (free to use) — https://www.pexels.com/photo/31124680/
const SLIDES = [
  {
    src: "/hero/red-car-polish.webp",
    alt: "White-gloved hands polishing the glossy red hood of a classic sports car",
  },
  {
    src: "/hero/red-car-foam.webp",
    alt: "Red classic car covered in thick white car-wash foam",
  },
  {
    src: "/hero/red-car-pressure-wash.webp",
    alt: "Red sports sedan being rinsed with a high-pressure washer",
  },
  {
    src: "/hero/red-car-squeegee.webp",
    alt: "Squeegee clearing water from the rear window of a red car",
  },
] as const;

const ARROW_CLASSES = cn(
  "inset-y-0 z-10 my-auto size-9 rounded-full border-0",
  "bg-gradient-to-br from-[#f7c948] to-[#e08a2c] text-white",
  "shadow-[0_4px_14px_rgba(15,23,42,0.28)] transition-[transform,filter] duration-200",
  "hover:scale-105 hover:brightness-105",
  "focus-visible:ring-2 focus-visible:ring-white/80",
  "disabled:pointer-events-none disabled:opacity-40 sm:size-10",
);

export default function Header() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setCurrent(api.selectedScrollSnap());

    api.on("select", onSelect).on("reInit", onSelect);

    return () => {
      api.off("select", onSelect).off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section
      aria-label="Car wash highlights"
      className="mx-auto w-full max-w-[1200px] px-4 pt-4 sm:px-6 sm:pt-5"
    >
      <Carousel
        aria-label="Featured car wash services"
        opts={{ loop: true, align: "start" }}
        setApi={setApi}
      >
        <CarouselContent className="ml-0">
          {SLIDES.map((slide, index) => (
            <CarouselItem key={slide.src} className="pl-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand/5 sm:aspect-[2/1] sm:rounded-3xl lg:aspect-[3/1]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  preload={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="(min-width: 1200px) 1200px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                  className="object-cover"
                />

                {/* Keeps the gold controls readable over bright photos. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent via-35% to-transparent"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious
          aria-label="Previous highlight"
          className={cn(ARROW_CLASSES, "left-3 right-auto sm:left-5")}
        />
        <CarouselNext
          aria-label="Next highlight"
          className={cn(ARROW_CLASSES, "right-3 left-auto sm:right-5")}
        />

        <div className="absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center sm:bottom-4">
          {SLIDES.map((slide, index) => {
            const isActive = index === current;

            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${index + 1}: ${slide.alt}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => api?.scrollTo(index)}
                className="group flex h-6 min-w-6 items-center justify-center px-1 focus-visible:outline-none"
              >
                <span
                  aria-hidden
                  className={cn(
                    "block h-2 rounded-full shadow-sm transition-all duration-300",
                    "group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-black/30",
                    isActive
                      ? "w-6 bg-brand-accent sm:w-8"
                      : "w-2 bg-white/60 group-hover:bg-white/90",
                  )}
                />
              </button>
            );
          })}
        </div>
      </Carousel>

      <p aria-live="polite" className="sr-only">
        Slide {current + 1} of {SLIDES.length}
      </p>
    </section>
  );
}
