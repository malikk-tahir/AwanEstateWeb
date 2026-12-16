"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

const STICKY_OFFSET = 20;

export function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY >= STICKY_OFFSET);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setMenu = useCallback((open: boolean) => {
    // Pause smooth scrolling synchronously so anchor links clicked inside the
    // menu can scroll immediately after it closes.
    ScrollSmoother.get()?.paused(open);
    setMenuOpen(open);
  }, []);

  return (
    <header>
      <div
        className={cn(
          "inset-x-0 top-0 z-50 w-full",
          isSticky
            ? "fixed animate-header-down bg-charcoal shadow-[0_2px_6px_0_rgb(19_19_22/0.08)]"
            : "absolute",
        )}
      >
        <div className="container-wide md:px-[10px] lg:px-[15px] xl:px-5 min-[1800px]:px-0">
          <div
            className={cn(
              "border-b transition-[padding] duration-300",
              isSticky
                ? "border-transparent py-3"
                : "border-white/25 py-[15px] md:py-5 xl:py-7",
            )}
          >
            <div className="flex items-center justify-between px-[15px] sm:px-[25px] md:px-5 lg:px-10 xl:grid xl:grid-cols-12 xl:px-0 4xl:px-[45px] min-[1800px]:px-[70px]">
              <div className="xl:col-span-3">
                <Logo tone="light" preload className="max-md:[&_img]:max-w-[120px]" />
              </div>

              <nav aria-label="Primary" className="hidden text-center xl:col-span-6 xl:block">
                <ul className="inline-block rounded-[60px] bg-[linear-gradient(239.18deg,rgb(255_255_255/0.22)_17.93%,rgb(255_255_255/0.055)_81.51%)] px-2.5 backdrop-blur-[20px]">
                  {mainNav.map((item) => (
                    <li key={item.href} className="mx-[13px] inline-block 2xl:mx-[19px]">
                      <Link
                        href={item.href}
                        className="link-underline inline-block -translate-y-0.5 py-[17.5px] text-[17px] leading-none font-semibold text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center justify-end xl:col-span-3">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="group mr-5 hidden items-center font-semibold text-white xl:flex 4xl:mr-[30px]"
                  aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
                >
                  <span className="mr-2.5 flex size-[52px] items-center justify-center rounded-full border border-white">
                    <Phone className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="hidden whitespace-nowrap group-hover:underline 2xl:inline">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </a>
                <Button href="#contact" className="hidden xl:inline-flex">
                  Get in touch
                </Button>
                <button
                  type="button"
                  onClick={() => setMenu(true)}
                  aria-label="Open menu"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  className="group ml-2.5 flex size-10 flex-col items-center justify-center gap-[5px] rounded-full bg-brand pr-2.5 lg:ml-5 xl:hidden"
                >
                  <span className="ml-auto block h-0.5 w-[13px] rounded-[20px] bg-ink group-hover:animate-bar" />
                  <span className="ml-auto block h-0.5 w-5 rounded-[20px] bg-ink group-hover:animate-bar group-hover:[animation-delay:0.1s]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenu(false)} />
    </header>
  );
}
