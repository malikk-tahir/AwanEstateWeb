import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Staggered vertical offsets for the four cards (desktop only). */
const layout = [
  "lg:col-span-7 lg:mr-10 xl:mr-[82px]",
  "lg:col-span-5 lg:translate-y-[175px] xl:translate-y-[280px]",
  "lg:col-span-5 lg:translate-y-[130px]",
  "lg:col-span-7 lg:ml-10 lg:translate-y-[260px] xl:ml-[82px] xl:translate-y-[400px]",
];

function ProjectCard({ project, className }: { project: Project; className?: string }) {
  return (
    <article
      className={cn(
        "group mb-5 self-start rounded-[20px] bg-white p-2.5 shadow-[0_0_60px_-10px_rgb(0_0_0/0.2)] md:mb-[30px] lg:mb-0",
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
        <Link
          href="#contact"
          tabIndex={-1}
          aria-hidden="true"
          className="invisible absolute bottom-[47%] left-1/2 flex size-[60px] -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-brand text-ink opacity-0 transition-all duration-300 group-hover:visible group-hover:bottom-1/2 group-hover:opacity-100 sm:size-20 xl:size-[100px]"
        >
          <svg viewBox="0 0 22 22" fill="none" className="size-[15px] xl:size-[22px]" aria-hidden="true">
            <path d="M1 21 21 1M1 1h20v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className="mx-2.5 flex items-center justify-between gap-4 md:mx-5 md:mb-5 xl:mx-[30px]">
        <div>
          <h3 className="mb-1 text-[20px] sm:mb-2.5 sm:text-[25px] xl:text-[30px]">
            <Link
              href="#contact"
              className="transition hover:text-brand"
              aria-label={`Enquire about ${project.title}`}
            >
              {project.title}
            </Link>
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

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      data-portfolio-area
      className="isolate overflow-hidden py-[70px] md:py-[100px] lg:pt-[120px] lg:pb-[380px] xl:pt-[145px] xl:pb-[540px]"
    >
      <div className="container-site relative">
        <h2
          id="projects-title"
          data-portfolio-text
          className="absolute top-[38%] left-[17%] -z-10 text-[100px] font-extrabold tracking-[-0.04em] whitespace-nowrap text-ink will-change-[transform,opacity] max-lg:sr-only lg:inline-block xl:top-[20%] xl:left-[7%] xl:text-[150px] 2xl:text-[180px]"
        >
          Our projects
        </h2>

        <div className="grid gap-x-7.5 lg:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} className={layout[index % layout.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
