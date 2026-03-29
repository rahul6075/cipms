"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Slide = {
  title: string;
  description: string;
  accent: string;
  stats: string[];
  imageSrc: string;
  imageAlt: string;
};

type IndiaCampaignSliderProps = {
  badge: string;
  slides: Slide[];
};

export function IndiaCampaignSlider({
  badge,
  slides,
}: IndiaCampaignSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[activeIndex];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] border border-amber-200/70 bg-white shadow-[0_20px_60px_rgba(217,119,6,0.10)]">
        <div className="grid gap-6 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <Badge className="border-amber-200 bg-amber-50 text-amber-700">
              {badge}
            </Badge>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                onClick={() =>
                  setActiveIndex((current) =>
                    current === 0 ? slides.length - 1 : current - 1,
                  )
                }
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                onClick={() =>
                  setActiveIndex((current) => (current + 1) % slides.length)
                }
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-amber-200 bg-slate-100">
              <div className="relative h-[13rem] sm:h-[15rem] lg:h-[16rem]">
                <Image
                  alt={activeSlide.imageAlt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src={activeSlide.imageSrc}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div
                className={cn(
                  "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]",
                  activeSlide.accent,
                )}
              >
                CIPMS
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                {activeSlide.title}
              </h3>
              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {activeSlide.description}
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {activeSlide.stats.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            aria-label={slide.title}
            className={cn(
              "h-2.5 rounded-full transition-all",
              index === activeIndex
                ? "w-10 bg-amber-500"
                : "w-2.5 bg-amber-200 hover:bg-amber-300",
            )}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
