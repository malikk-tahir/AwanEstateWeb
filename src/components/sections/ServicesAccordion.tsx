"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import type { Service } from "@/data/services";
import { cn, indexLabel } from "@/lib/utils";

type ServicesAccordionProps = {
  services: Service[];
  defaultOpen?: number;
};

/**
 * One-open-at-a-time accordion. The open item's header row slides away and its
 * orange detail panel expands in its place, as in the reference.
 */
export function ServicesAccordion({ services, defaultOpen = 0 }: ServicesAccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div>
      {services.map((service, index) => {
        const isOpen = index === openIndex;
        const isLast = index === services.length - 1;
        const headerId = `${baseId}-header-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        const number = indexLabel(index);

        return (
          <div key={service.title} data-fade data-delay="0.2">
            <h3 className="mb-0 text-[18px] tracking-[-0.03px] sm:text-[24px]">
              <button
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(index)}
                className={cn(
                  "block w-full p-5 text-left transition-all duration-300 xl:px-10 xl:py-[34px]",
                  isOpen
                    ? "invisible -mb-[79px] opacity-0 sm:-mb-[71px] xl:-mb-[100px]"
                    : "visible mb-0 border-t border-black/10 opacity-100",
                  isLast && !isOpen && "border-b",
                )}
              >
                <span className="grid grid-cols-12 items-center gap-x-7.5">
                  <span className="col-span-2 text-[20px] leading-8 font-semibold tracking-[-0.03em] text-body md:col-span-3 md:text-[24px] lg:col-span-6">
                    {number}
                  </span>
                  <span className="col-span-10 flex items-center justify-between gap-4 md:col-span-9 lg:col-span-6">
                    {service.title}
                    <Plus className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-[350ms] ease-in-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="relative z-[1] rounded-[20px] bg-brand p-5 lg:px-5 lg:py-[30px] xl:p-10">
                  <div className="grid gap-x-7.5 sm:grid-cols-12">
                    <span className="mb-[15px] block text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] text-ink sm:col-span-2 md:col-span-1 md:mb-0 lg:text-[50px] xl:col-span-2">
                      {number}
                    </span>
                    <div className="hidden md:col-span-4 md:flex xl:col-span-3">
                      <Image
                        src={service.image}
                        alt=""
                        width={270}
                        height={260}
                        className="h-auto w-full max-w-[270px] self-start rounded-[20px]"
                      />
                    </div>
                    <div className="sm:col-span-10 md:col-span-7">
                      <div className="mb-5 sm:mb-[30px] md:mb-[42px] lg:mb-[90px] xl:mb-[104px]">
                        <div className="flex justify-between gap-4">
                          <p className="mb-[5px] text-[27px] leading-[1.1] font-semibold tracking-[-0.03px] text-ink xl:mb-[18px] xl:text-[35px] 2xl:text-[42px]">
                            {service.title}
                          </p>
                          <Minus className="mt-5 size-3.5 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
                        </div>
                        <p className="text-[15px] text-ink lg:text-base">{service.description}</p>
                      </div>
                      <ul className="flex flex-wrap gap-y-[5px]">
                        {service.tags.map((tag) => (
                          <li
                            key={tag}
                            className="mr-1.5 inline-block rounded-[30px] border border-black/35 px-[9px] py-1 text-[15px] leading-none font-medium text-ink transition duration-300 hover:border-transparent hover:bg-white sm:px-[14px] sm:py-[5px] sm:text-base"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
