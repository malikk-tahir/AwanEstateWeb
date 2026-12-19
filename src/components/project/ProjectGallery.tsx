"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PhotoTag, ProjectPhoto } from "@/data/projects";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 4000; // 2s pause + 2s glide, as in the reference slider
const ALL = "All photos";

type Tab = typeof ALL | PhotoTag;

type ProjectGalleryProps = {
  title: string;
  photos: ProjectPhoto[];
};

const arrowButton =
  "flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/15 text-ink transition hover:border-transparent hover:bg-brand";

/**
 * Looping photo slider with category tabs (tp-project-gallery in the reference).
 * The photos are repeated so the track can always move forward; when it has moved
 * one full set, it jumps back without a transition, which looks seamless.
 */
export function ProjectGallery({ title, photos }: ProjectGalleryProps) {
  const tabs: Tab[] = [ALL, ...(["Exterior", "Interior"] as const).filter((tag) => photos.some((p) => p.tag === tag))];
  const [tab, setTab] = useState<Tab>(ALL);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const shown = tab === ALL ? photos : photos.filter((p) => p.tag === tab);
  const count = shown.length;
  // Enough copies that a full view (up to 3 slides) is always filled.
  const copies = Math.max(2, Math.ceil(6 / count) + 1);
  const slides = Array.from({ length: copies }, () => shown).flat();

  const chooseTab = (next: Tab) => {
    setAnimate(false);
    setIndex(0);
    setTab(next);
  };

  const next = () => {
    setAnimate(true);
    setIndex((i) => i + 1);
  };

  const previous = () => {
    if (index > 0) {
      setAnimate(true);
      setIndex(index - 1);
      return;
    }
    // At the start: jump to the same slide one set ahead, then glide back.
    setAnimate(false);
    setIndex(count);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        setIndex(count - 1);
      }),
    );
  };

  // After a full set has scrolled past, snap back by one set without animating.
  const onTransitionEnd = () => {
    if (index >= count) {
      setAnimate(false);
      setIndex(index - count);
    }
  };

  // Re-enable the transition on the frame after an instant jump.
  useEffect(() => {
    if (animate) return;
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setAnimate(true);
      setIndex((i) => i + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, tab]);

  return (
    <section aria-labelledby="project-gallery-title" className="overflow-hidden pb-[30px]">
      <div className="container-site mb-[35px] flex flex-wrap items-center justify-between gap-5 md:mb-[50px]">
        <h2 id="project-gallery-title" className="text-[30px] xl:text-[36px]">
          {title}
        </h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-[5px] sm:gap-2.5">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={tab === item}
                onClick={() => chooseTab(item)}
                className={cn(
                  "cursor-pointer rounded-[30px] border px-[9px] py-[5px] leading-none font-semibold text-ink transition",
                  tab === item ? "border-transparent bg-brand" : "border-black/15 hover:border-brand",
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={previous} aria-label="Previous photo" className={arrowButton}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next photo" className={arrowButton}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="px-3 sm:px-0 md:-mx-[130px]"
      >
        <ul
          aria-live="off"
          style={{ "--i": index } as CSSProperties}
          onTransitionEnd={onTransitionEnd}
          className={cn(
            "gallery-track flex gap-5",
            animate && "transition-transform duration-[2000ms] ease-in-out motion-reduce:duration-[1ms]",
          )}
        >
          {slides.map((item, slide) => (
            <li
              key={`${item.src}-${slide}`}
              aria-hidden={slide < index || slide >= index + 3 ? true : undefined}
              className="gallery-slide relative aspect-[553/420] shrink-0 overflow-hidden rounded-[20px]"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(min-width: 768px) 40vw, (min-width: 568px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_0%,rgb(0_0_0/0.6)_100%)] px-4 pt-10 pb-3.5 font-semibold text-white sm:px-5 sm:pb-4">
                {item.caption}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
