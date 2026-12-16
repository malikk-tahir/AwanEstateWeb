"use client";

import { useRef, type MouseEvent } from "react";
import Image from "next/image";
import type { AwardItem } from "@/data/awards";
import { ArrowIcon } from "@/components/ui/Button";

function AwardRow({ award, delay }: { award: AwardItem; delay: number }) {
  const reveal = useRef<HTMLDivElement>(null);

  // The trophy image follows the cursor inside the row (hover-reveal-img).
  const onMouseMove = (event: MouseEvent<HTMLLIElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (reveal.current) {
      reveal.current.style.transform = `translate(${event.clientX - rect.left}px, ${event.clientY - rect.top}px)`;
    }
  };

  return (
    <li
      data-fade
      data-delay={String(delay)}
      onMouseMove={onMouseMove}
      className="group relative border-b border-black/10 px-[27px] py-[25px] first:border-t"
    >
      <div className="flex flex-wrap items-center text-ink transition duration-300 group-hover:text-brand">
        <span className="mb-2.5 inline-block w-full leading-none font-medium md:mb-0 md:w-[12%] xl:w-[18%]">
          {award.year}
        </span>
        <h3 className="mb-2.5 w-full -translate-y-0.5 text-[20px] text-inherit md:mb-0 md:w-[55%]">
          {award.title}
        </h3>
        <p className="mb-2.5 w-full leading-none font-medium md:mb-0 md:w-[21%] xl:w-[15%]">
          {award.category}
        </p>
        <span className="inline-block w-[12%] -translate-y-px leading-none md:text-end">
          <ArrowIcon className="inline-block size-3" />
        </span>
      </div>
      <div
        ref={reveal}
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 z-[9] scale-[0.4] overflow-hidden opacity-0 transition-[opacity,scale,transform] duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-hover:visible group-hover:-top-[58px] group-hover:scale-100 group-hover:opacity-100 max-md:hidden"
      >
        <Image src={award.image} alt="" width={305} height={305} className="h-auto w-[70%] xl:w-auto" />
      </div>
    </li>
  );
}

export function AwardsList({ awards }: { awards: AwardItem[] }) {
  return (
    <ul>
      {awards.map((award, index) => (
        <AwardRow key={award.title} award={award} delay={Math.min(0.1 * (index + 1), 0.5)} />
      ))}
    </ul>
  );
}
