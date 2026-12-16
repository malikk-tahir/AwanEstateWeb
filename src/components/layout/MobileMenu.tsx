"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/data/navigation";
import { galleryImages } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const gallery = [...galleryImages, galleryImages[0]];

/** Off-canvas side panel (tp-offcanvas in the reference). */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed top-0 right-0 z-[99] h-full bg-black transition-all duration-500 ease-smooth",
          open ? "visible w-full opacity-50 delay-0" : "invisible w-0 opacity-0 delay-300",
        )}
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={cn(
          "fixed top-0 right-0 z-[999] h-full w-full overflow-y-auto overscroll-contain bg-white px-[30px] py-[35px] [scrollbar-width:none] min-[401px]:w-[400px] min-[401px]:px-10 min-[401px]:py-[50px]",
          "transition-all ease-smooth",
          open
            ? "visible translate-x-0 opacity-100 delay-300 duration-300"
            : "invisible translate-x-full opacity-0 duration-500",
        )}
      >
        <div className="mb-10 flex items-center justify-between">
          <Logo tone="dark" />
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="text-ink transition duration-500 hover:rotate-[-90deg] hover:text-brand"
          >
            <X className="size-[30px]" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mb-[30px]">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-brand py-[5px]">
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block font-semibold text-ink transition hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mb-[30px]">
          <h3 className="mb-[7px] text-[25px]">Let&rsquo;s make it real</h3>
          <p className="m-0">{siteConfig.description}</p>
        </div>

        <div className="mb-[30px] grid grid-cols-4 gap-2.5">
          {gallery.map((src, index) => (
            <Image
              key={`${src}-${index}`}
              src={src}
              alt=""
              width={142}
              height={128}
              className="aspect-[71/64] w-full rounded-[5px] object-cover"
            />
          ))}
        </div>

        <div className="mb-[30px]">
          <h3 className="mb-[7px] text-[25px]">Information</h3>
          <ul>
            <li>
              <a href={siteConfig.contact.phoneHref} className="text-[17px] text-ink hover:text-brand">
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[17px] text-ink hover:text-brand">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <SocialLinks itemClassName="rounded-[5px] border-brand" />
      </div>
    </>
  );
}
