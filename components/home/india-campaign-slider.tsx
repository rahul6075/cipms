"use client";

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
};

type IndiaCampaignSliderProps = {
  badge: string;
  slides: Slide[];
};

function ParliamentIllustration() {
  return (
    <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2d9" />
          <stop offset="100%" stopColor="#ffe1b5" />
        </linearGradient>
      </defs>
      <rect width="420" height="260" rx="28" fill="url(#sky)" />
      <circle cx="338" cy="58" r="24" fill="#ffd38e" />
      <rect x="74" y="166" width="272" height="50" rx="12" fill="#fffaf0" />
      <rect x="94" y="136" width="232" height="38" rx="10" fill="#f3e2c2" />
      <path d="M150 136c12-40 34-60 60-60s48 20 60 60H150Z" fill="#dd8a27" />
      <rect x="204" y="56" width="12" height="34" rx="6" fill="#1f2937" />
      <path d="M210 46l18 12h-36l18-12Z" fill="#1f2937" />
      <rect x="112" y="178" width="16" height="30" rx="4" fill="#dd8a27" />
      <rect x="152" y="178" width="16" height="30" rx="4" fill="#dd8a27" />
      <rect x="192" y="178" width="16" height="30" rx="4" fill="#dd8a27" />
      <rect x="232" y="178" width="16" height="30" rx="4" fill="#dd8a27" />
      <rect x="272" y="178" width="16" height="30" rx="4" fill="#dd8a27" />
      <path d="M52 224h316" stroke="#d9a96a" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function VotingIllustration() {
  return (
    <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="260" rx="28" fill="#fff7ec" />
      <rect x="270" y="62" width="92" height="118" rx="14" fill="#ffffff" stroke="#f0d7b5" strokeWidth="4" />
      <rect x="286" y="86" width="60" height="10" rx="5" fill="#ff9933" />
      <rect x="286" y="106" width="60" height="10" rx="5" fill="#ffffff" stroke="#d7d7d7" strokeWidth="2" />
      <rect x="286" y="126" width="60" height="10" rx="5" fill="#138808" />
      <rect x="292" y="50" width="48" height="24" rx="8" fill="#1f2937" />
      <path d="M88 182c0-22 16-38 36-38s36 16 36 38v20H88v-20Z" fill="#ffb36d" />
      <circle cx="124" cy="126" r="24" fill="#ffd7a8" />
      <rect x="180" y="146" width="60" height="12" rx="6" fill="#1f2937" />
      <path d="M206 146v-28h18l18 12-18 16h-18Z" fill="#ff9933" />
      <path d="M144 222h204" stroke="#e2c08b" strokeWidth="8" strokeLinecap="round" />
      <circle cx="84" cy="226" r="10" fill="#138808" />
      <circle cx="336" cy="226" r="10" fill="#ff9933" />
    </svg>
  );
}

function RallyIllustration() {
  return (
    <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden="true">
      <rect width="420" height="260" rx="28" fill="#fff5eb" />
      <path d="M0 192c72-28 144-42 210-42s138 14 210 42v68H0v-68Z" fill="#fff0d8" />
      <rect x="196" y="74" width="24" height="86" rx="12" fill="#1f2937" />
      <rect x="176" y="66" width="64" height="34" rx="16" fill="#334155" />
      <path d="M108 118h92" stroke="#ff9933" strokeWidth="10" strokeLinecap="round" />
      <path d="M114 138h108" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
      <path d="M120 158h96" stroke="#138808" strokeWidth="10" strokeLinecap="round" />
      <circle cx="96" cy="202" r="18" fill="#138808" opacity="0.85" />
      <circle cx="146" cy="214" r="14" fill="#ff9933" opacity="0.82" />
      <circle cx="310" cy="204" r="18" fill="#ff9933" opacity="0.8" />
      <circle cx="350" cy="216" r="14" fill="#138808" opacity="0.84" />
    </svg>
  );
}

const illustrations = [
  ParliamentIllustration,
  VotingIllustration,
  RallyIllustration,
];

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
  const ActiveIllustration = illustrations[activeIndex % illustrations.length];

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

          <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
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
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] border border-amber-200 bg-[linear-gradient(180deg,#fff9ef_0%,#fff2df_100%)] p-4">
              <div className="absolute -top-8 right-4 h-20 w-20 rounded-full bg-amber-200/50 blur-2xl" />
              <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl" />
              <div className="relative animate-[float_6s_ease-in-out_infinite]">
                <ActiveIllustration />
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
