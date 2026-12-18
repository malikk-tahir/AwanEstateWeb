"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectView } from "./ProjectView";

/** Staggered vertical offsets for the four cards (desktop only). */
const layout = [
  "lg:col-span-7 lg:mr-10 xl:mr-[82px]",
  "lg:col-span-5 lg:translate-y-[175px] xl:translate-y-[280px]",
  "lg:col-span-5 lg:translate-y-[130px]",
  "lg:col-span-7 lg:ml-10 lg:translate-y-[260px] xl:ml-[82px] xl:translate-y-[400px]",
];

type ProjectCardProps = {
  project: Project;
  className?: string;
  onOpen: () => void;
};

function ProjectCard({ project, className, onOpen }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative mb-5 cursor-pointer self-start rounded-[20px] bg-white p-2.5 shadow-[0_0_60px_-10px_rgb(0_0_0/0.2)] md:mb-[30px] lg:mb-0",
        className,
      )}
    >
      <div className="relative mb-5 w-full overflow-hidden rounded-[15px] text-center xl:mb-[30px]">
        <Image
          src={project.image}
          alt={`${project.title} by Awan Real Estate`}
          width={project.width}
          height={project.height}
          sizes="(min-width: 992px) 655px, 100vw"
          className="h-auto w-full transition duration-500 group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="invisible absolute bottom-[47%] left-1/2 flex size-[60px] -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-brand text-ink opacity-0 transition-all duration-300 group-hover:visible group-hover:bottom-1/2 group-hover:opacity-100 sm:size-20 xl:size-[100px]"
        >
          <svg viewBox="0 0 22 22" fill="none" className="size-[15px] xl:size-[22px]">
            <path d="M1 21 21 1M1 1h20v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div className="mx-2.5 flex items-center justify-between gap-4 md:mx-5 md:mb-5 xl:mx-[30px]">
        <div>
          <h3 className="mb-1 text-[20px] sm:mb-2.5 sm:text-[25px] xl:text-[30px]">
            {/* The ::after layer stretches the button over the whole card, so any click opens it. */}
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              className="cursor-pointer text-left transition after:absolute after:inset-0 after:rounded-[20px] hover:text-brand focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand"
            >
              {project.title}
              <span className="sr-only">: view project details</span>
            </button>
          </h3>
          <span className="inline-block leading-none">{project.location}</span>
        </div>
        <span className="inline-block shrink-0 rounded-[42px] bg-mist px-[15px] py-2 text-[15px] leading-none font-medium transition delay-100 duration-300 group-hover:bg-brand group-hover:text-ink sm:px-[25px] sm:py-[13px] sm:text-base">
          {project.category}
        </span>
      </div>
    </article>
  );
}

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <div className="grid gap-x-7.5 lg:grid-cols-12">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            className={layout[index % layout.length]}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>

      <ProjectView project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
