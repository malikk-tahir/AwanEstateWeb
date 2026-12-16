"use client";

import { useEffect, useState } from "react";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const SHOW_AFTER = 300;

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(0, true);
    else window.scrollTo({ top: 0 });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-5 z-[99] flex size-11 items-center justify-center rounded-full bg-brand text-ink shadow-[0_8px_16px_rgb(3_4_28/0.3)] transition-all duration-[400ms] hover:-translate-y-1 sm:right-[50px]",
        visible ? "visible bottom-5 opacity-100 sm:bottom-[50px]" : "invisible bottom-0 opacity-0",
      )}
    >
      <ArrowUp className="size-4" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
