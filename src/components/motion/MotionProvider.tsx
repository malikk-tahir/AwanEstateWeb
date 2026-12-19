"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

type FadeFrom = "top" | "bottom" | "left" | "right";

function readNumber(el: HTMLElement, key: string, fallback: number) {
  const raw = el.dataset[key];
  const value = raw === undefined ? NaN : Number(raw);
  return Number.isFinite(value) ? value : fallback;
}

/**
 * Wraps page content in ScrollSmoother and wires up the declarative
 * animations used by the sections:
 *
 *   data-fade="bottom|top|left|right"  data-delay  data-duration  data-offset  data-ease
 *   data-split                          character reveal (hero title)
 *   data-zoom-in                        image scale-in reveal
 *   data-speed="auto" / "0.8"           ScrollSmoother parallax (built in)
 *   data-portfolio-area / -text         pinned "back text" that scales and fades
 *   data-count="36"                     count-up number
 *   data-fixed-bg                       image that stays still while its frame scrolls
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  // The provider lives in the root layout, so animations are rebuilt for each page.
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const smoother = ScrollSmoother.create({
          wrapper: wrapper.current,
          content: content.current,
          smooth: 0.5,
          effects: true,
          smoothTouch: 0.1,
          ignoreMobileResize: true,
        });

        // Fade-in reveals (tp_fade_anim in the reference).
        gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
          const from = (el.dataset.fade || "bottom") as FadeFrom;
          const offset = readNumber(el, "offset", 40);
          gsap.from(el, {
            autoAlpha: 0,
            x: from === "left" ? -offset : from === "right" ? offset : 0,
            y: from === "top" ? -offset : from === "bottom" ? offset : 0,
            duration: readNumber(el, "duration", 0.9),
            delay: readNumber(el, "delay", 0.15),
            ease: el.dataset.ease || "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        // Character reveal (tp-char-animation in the reference).
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars,words" });
          gsap.set(el, { autoAlpha: 1, perspective: 300 });
          gsap.from(split.chars, {
            x: 100,
            autoAlpha: 0,
            duration: 1,
            delay: 0.6,
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 90%" },
          });
        });

        // Image zoom-in reveal (anim-zoomin in the reference).
        gsap.utils.toArray<HTMLElement>("[data-zoom-in]").forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            scale: 1.2,
            duration: 2,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 100%" },
          });
        });

        // Smooth in-page anchor navigation ("#about" or "/#about" on the current page),
        // including links outside the wrapper. Links to other pages are left to next/link.
        const onClick = (event: MouseEvent) => {
          const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
          if (!link) return;
          const url = new URL(link.href);
          if (url.origin !== location.origin || url.pathname !== location.pathname) return;
          if (url.hash.length < 2) return;
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (!target) return;
          event.preventDefault();
          smoother.scrollTo(target, true, "top top");
          history.replaceState(null, "", url.hash);
        };
        // Capture phase: runs before next/link, which skips its own navigation
        // once the click is defaultPrevented, so ScrollSmoother does the scrolling.
        document.addEventListener("click", onClick, true);

        return () => document.removeEventListener("click", onClick, true);
      });

      // Pinned, scaling "back text" behind the portfolio grid (desktop only).
      mm.add(`${MOTION_OK} and (min-width: 993px)`, () => {
        const area = document.querySelector<HTMLElement>("[data-portfolio-area]");
        const text = document.querySelector<HTMLElement>("[data-portfolio-text]");
        if (!area || !text) return;

        const range = { trigger: area, start: "top center-=300", end: "bottom bottom", scrub: 3 };
        gsap
          .timeline({ scrollTrigger: { ...range, pin: text, pinSpacing: false } })
          .to(text, { scale: 1, duration: 1 })
          .to(text, { scale: 1.1, duration: 1 })
          .to(text, { scale: 1.2, duration: 1 }, "+=2");
        gsap.to(text, { opacity: 0, scrollTrigger: range });
      });

      // Count-up numbers (odometer in the reference). Markup holds the final value.
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const counter = { value: 0 };
          const target = readNumber(el, "count", 0);
          el.textContent = "0";
          gsap.to(counter, {
            value: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = String(Math.round(counter.value));
            },
            scrollTrigger: { trigger: el, start: "top 90%" },
          });
        });
      });

      // Fixed backgrounds (background-attachment: fixed / jarallax in the reference).
      // CSS fixed backgrounds break inside ScrollSmoother's transformed content, so a
      // viewport-sized image is moved with the scroll to stay still on screen.
      mm.add("all", () => {
        gsap.utils.toArray<HTMLElement>("[data-fixed-bg]").forEach((el) => {
          const frame = el.parentElement;
          if (!frame) return;
          gsap.set(el, { height: "100lvh" });
          gsap.fromTo(
            el,
            { y: () => -window.innerHeight },
            {
              y: () => frame.offsetHeight,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      document.documentElement.classList.remove("motion-pending");

      return () => mm.revert();
    },
    { scope: wrapper, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content" ref={content}>
        {children}
      </div>
    </div>
  );
}
