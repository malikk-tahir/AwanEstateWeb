"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type SyntheticEvent } from "react";
import Image from "next/image";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Check, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Project } from "@/data/projects";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon } from "@/components/ui/Button";

type ProjectViewProps = {
  project: Project | null;
  onClose: () => void;
};

/** Scrolls to a section, through ScrollSmoother when it is running. */
function scrollToSection(selector: string) {
  const target = document.querySelector(selector);
  if (!target) return;
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(target, true, "top top");
  else target.scrollIntoView({ behavior: "smooth" });
}

const closeButton =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-ink transition hover:bg-white md:size-[52px]";

/**
 * Full-screen project page: title, details, contact actions and a justified photo
 * gallery. Clicking a photo opens it in a lightbox with previous/next controls.
 */
export function ProjectView({ project, onClose }: ProjectViewProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  // Open the native modal for the chosen project and stop the page scrolling behind it.
  useEffect(() => {
    const el = dialog.current;
    if (!project || !el) return;
    el.showModal();
    el.scrollTop = 0;
    const root = document.documentElement;
    ScrollSmoother.get()?.paused(true);
    root.classList.add("overflow-hidden");
    return () => {
      ScrollSmoother.get()?.paused(false);
      root.classList.remove("overflow-hidden");
    };
  }, [project]);

  const close = () => dialog.current?.close();

  const onDialogClose = () => {
    setPhotoIndex(null);
    onClose();
  };

  // Escape closes the lightbox first, and only then the whole project view.
  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (photoIndex !== null) {
      event.preventDefault();
      setPhotoIndex(null);
    }
  };

  const total = project?.gallery.length ?? 0;
  const step = (delta: number) =>
    setPhotoIndex((index) => (index === null ? null : (index + delta + total) % total));

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (photoIndex === null) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const goToContactForm = () => {
    close();
    // Wait a frame so ScrollSmoother is un-paused before it scrolls.
    requestAnimationFrame(() => scrollToSection("#contact"));
  };

  const photo = project && photoIndex !== null ? project.gallery[photoIndex] : null;
  const photoNumber = (photoIndex ?? 0) + 1;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-view-title"
      onClose={onDialogClose}
      onCancel={onCancel}
      onKeyDown={onKeyDown}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto overscroll-contain bg-charcoal p-0 text-white opacity-100 transition duration-500 backdrop:bg-charcoal starting:translate-y-8 starting:opacity-0 motion-reduce:transition-none"
    >
      {project && (
        <>
          <header className="sticky top-0 z-10 bg-charcoal/85 backdrop-blur-[12px]">
            <div className="container-wide flex items-center justify-between gap-4 px-3 py-4 md:px-[30px] md:py-5">
              <Image
                src="/awan-logo-white.png"
                alt={siteConfig.legalName}
                width={140}
                height={48}
                className="h-auto w-[120px] md:w-[140px]"
              />
              <button type="button" onClick={close} aria-label="Close project" className={closeButton}>
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="container-wide px-3 pt-8 pb-16 md:px-[30px] md:pt-[50px] md:pb-[100px]">
            <div className="mb-10 grid gap-x-7.5 gap-y-8 md:mb-[60px] lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-[42px] bg-brand px-[18px] py-2 text-[15px] leading-none font-medium text-ink">
                    {project.category}
                  </span>
                  <span className="text-[15px] text-white/60">
                    {project.gallery.length} photos
                  </span>
                </div>
                <h2
                  id="project-view-title"
                  className="mb-5 text-[40px] leading-[1.05] font-bold tracking-[-0.03em] text-white md:text-[60px] xl:text-[80px]"
                >
                  {project.title}
                </h2>
                <p className="mb-3 text-[20px] leading-[1.3] font-semibold text-white">
                  {project.location}
                </p>
                <p className="max-w-[640px] text-white/70">{project.summary}</p>
              </div>

              <div className="flex flex-col justify-end lg:col-span-5">
                <ul className="mb-[30px] flex flex-wrap gap-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 rounded-[42px] border border-white/15 px-4 py-2 text-[15px] leading-5"
                    >
                      <Check className="size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappLink(
                      `Hello Awan Real Estate, I am interested in your ${project.title} (${project.category}) project. Please share more details.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    <span>Enquire on WhatsApp</span>
                    <span className="btn-icon">
                      <ArrowIcon />
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <button type="button" onClick={goToContactForm} className="btn btn-outline-white">
                    <span>Contact form</span>
                    <span className="btn-icon">
                      <ArrowIcon />
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Justified rows: each photo grows in proportion to its aspect ratio (--r),
                so every row fills the width at an even height. The ::after filler stops
                the last row from stretching. */}
            <ul className="flex flex-wrap gap-2 after:grow-[999] after:content-[''] md:gap-2.5">
              {project.gallery.map((item, index) => (
                <li
                  key={`${item.src}-${index}`}
                  style={{ "--r": item.width / item.height } as CSSProperties}
                  className="relative aspect-(--r) grow-(--r) basis-[calc(var(--r)*100px)] md:basis-[calc(var(--r)*200px)] xl:basis-[calc(var(--r)*240px)] 3xl:basis-[calc(var(--r)*280px)]"
                >
                  <button
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    className="group/photo absolute inset-0 cursor-zoom-in overflow-hidden rounded-[10px] md:rounded-[15px]"
                  >
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(min-width: 768px) 40vw, 60vw"
                      className="object-cover transition duration-700 group-hover/photo:scale-105"
                    />
                    <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_55%,rgb(0_0_0/0.75)_100%)]" />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-left md:p-5">
                      <span className="text-[14px] leading-tight font-semibold md:text-[17px]">{item.caption}</span>
                      <Expand
                        className="size-4 shrink-0 opacity-0 transition group-hover/photo:opacity-100 max-md:hidden"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {photo && (
            <div
              role="group"
              aria-roledescription="photo viewer"
              aria-label={`${photo.caption}, photo ${photoNumber} of ${total}`}
              className="fixed inset-0 z-20 flex flex-col bg-charcoal"
            >
              <div className="flex items-center justify-between gap-4 px-3 py-4 md:px-[30px] md:py-5">
                <p className="text-[15px] text-white/70">
                  <span className="font-semibold text-white">{photo.caption}</span>
                  <span className="mx-2">·</span>
                  {photoNumber} / {total}
                </p>
                <button
                  type="button"
                  onClick={() => setPhotoIndex(null)}
                  aria-label="Close photo"
                  autoFocus
                  className={closeButton}
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 md:px-[100px] md:pb-10">
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.caption}
                  width={photo.width}
                  height={photo.height}
                  sizes="100vw"
                  className="max-h-full w-auto rounded-[10px] object-contain"
                />
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur-[10px] transition hover:bg-brand hover:text-ink md:left-[30px] md:size-[52px]"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur-[10px] transition hover:bg-brand hover:text-ink md:right-[30px] md:size-[52px]"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
