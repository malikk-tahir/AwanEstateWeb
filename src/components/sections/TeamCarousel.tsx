"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 3000; // 1s pause + 2s glide, as in the reference slider

type TeamCarouselProps = {
  members: TeamMember[];
};

/** Signed distance of a card from the active slot on a looping track. */
function slotOffset(index: number, active: number, total: number) {
  const half = Math.floor(total / 2);
  return ((((index - active + half) % total) + total) % total) - half;
}

/**
 * Centred, looping, auto-advancing carousel: the active card is full size with its
 * caption, neighbours are scaled down. Positions come from CSS variables on
 * `.team-track` (see globals.css) so sizes stay responsive.
 */
export function TeamCarousel({ members }: TeamCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % members.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, members.length]);

  return (
    <>
      <ul className="sr-only">
        {members.map((member, index) => (
          <li key={`${member.name}-${index}`}>
            {member.name}, {member.role}
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="team-track relative flex items-center overflow-hidden md:min-h-[410px] xl:min-h-[500px] 2xl:min-h-[600px]"
      >
        <div className="team-spacer" />
        {members.map((member, index) => {
          const offset = slotOffset(index, active, members.length);
          const isActive = offset === 0;
          const position = {
            "--a": Math.sign(offset),
            "--b": Math.max(Math.abs(offset) - 1, 0),
            "--k": isActive ? 1 : "var(--s)",
          } as CSSProperties;

          return (
            <div
              key={`${member.name}-${index}`}
              style={position}
              className={cn(
                "team-card overflow-hidden rounded-[20px]",
                Math.abs(offset) >= 2 ? "opacity-0" : "opacity-100",
              )}
            >
              <Image
                src={member.image}
                alt=""
                fill
                sizes="(min-width: 1400px) 520px, (min-width: 768px) 420px, 100vw"
                className="object-cover"
              />
              <div
                className={cn(
                  "absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_45%,rgb(0_0_0/0.7)_100%)] transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
              <div
                className={cn(
                  "absolute inset-x-0 flex items-center justify-between gap-4 p-[30px] transition-all duration-300 sm:p-[50px] md:p-[30px] xl:p-[50px]",
                  isActive ? "visible bottom-0 opacity-100" : "invisible -bottom-5 opacity-0",
                )}
              >
                <div>
                  <p className="mb-0 text-[20px] leading-[1.1] font-semibold tracking-[-0.02em] text-white sm:mb-[3px] sm:text-[26px]">
                    {member.name}
                  </p>
                  <span className="inline-block text-[15px] leading-none font-medium text-white sm:text-base">
                    {member.role}
                  </span>
                </div>
                <Link
                  href="#contact"
                  tabIndex={-1}
                  className="flex size-[45px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/20 text-brand backdrop-blur-[15px] transition hover:bg-white md:size-[60px]"
                >
                  <ArrowUpRight className="size-[18px] md:size-[22px]" strokeWidth={2} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
