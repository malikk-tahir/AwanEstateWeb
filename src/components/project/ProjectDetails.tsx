import Image from "next/image";
import {
  Building2,
  CalendarCheck,
  Layers,
  MapPin,
  Ruler,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/projects";

const subheading = "mb-2.5 text-[30px] xl:mb-[25px] xl:text-[36px]";

/** Project overview (tp-project-details-area in the reference). */
export function ProjectDetails({ project }: { project: Project }) {
  const keyFacts: { label: string; value: string; icon: LucideIcon }[] = [
    { label: "Status", value: project.status, icon: Layers },
    { label: "Project type", value: project.projectType, icon: Building2 },
    { label: "Project area", value: project.projectArea, icon: Ruler },
    { label: "Completion", value: project.completion, icon: CalendarCheck },
    { label: "Price range", value: project.priceRange, icon: Wallet },
  ];

  return (
    <section className="overflow-hidden pt-[70px] pb-[35px] md:pt-[100px] md:pb-10 xl:pt-[145px] xl:pb-[85px]">
      <div className="container-site">
        <div className="mb-[35px] text-center md:mb-10 lg:mb-[50px]">
          <span
            data-fade
            data-delay="0.1"
            className="mb-5 inline-flex items-center gap-[5px] rounded-[30px] bg-brand px-[21px] py-[9px] leading-none font-medium text-ink"
          >
            <MapPin className="size-4" strokeWidth={2} aria-hidden="true" />
            {project.area}
          </span>
          <h1 data-fade data-delay="0.2" className="text-[35px] lg:text-[40px] xl:text-[50px]">
            {project.title}
          </h1>
        </div>

        {/* Key facts over a still background image (jarallax in the reference). */}
        <div className="relative isolate mb-[50px] overflow-hidden rounded-[20px] pt-[200px] max-sm:pb-3 sm:pt-[180px] lg:mb-[90px]">
          <div data-fixed-bg aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full">
            <Image src={project.coverImage} alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="flex justify-end">
            <dl className="flex-1 bg-white p-5 max-sm:mx-3 max-sm:rounded-[15px] max-sm:shadow-[0_10px_30px_rgb(0_0_0/0.15)] sm:w-8/12 sm:flex-none sm:rounded-tl-[20px] sm:p-[30px] md:ml-[50px] lg:w-6/12 lg:p-[60px] xl:w-5/12">
              {keyFacts.map(({ label, value, icon: Icon }, index) => (
                <div
                  key={label}
                  className={`group flex items-center ${index < keyFacts.length - 1 ? "pb-[15px] md:pb-5" : ""}`}
                >
                  <span className="mr-[15px] flex size-12 shrink-0 items-center justify-center rounded-full border border-transparent bg-brand text-ink transition duration-300 group-hover:border-brand group-hover:bg-transparent sm:size-[60px] md:mr-[30px]">
                    <Icon className="size-5 sm:size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="leading-none font-medium md:text-[18px] max-lg:text-base">{label}</dt>
                    <dd className="mt-1.5 text-[18px] leading-none font-semibold tracking-[-0.02em] text-ink lg:text-[20px]">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mb-[30px] lg:mb-[45px]">
          <h2 className={subheading}>Project description</h2>
          <p>{project.description}</p>
        </div>

        <div className="border-b border-black/10 pb-[30px] lg:pb-[55px]">
          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 rounded-[15px] bg-mist p-5 sm:grid-cols-3 sm:p-[25px] lg:flex lg:justify-between lg:gap-x-7.5 lg:rounded-none lg:bg-transparent lg:p-0 xl:w-11/12">
            {project.specs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-[15px] leading-tight font-medium md:text-[18px] md:leading-none">{spec.label}</dt>
                <dd className="mt-1.5 text-[17px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[18px] lg:text-[20px] lg:leading-none">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-x-7.5 gap-y-[30px] pt-[30px] lg:grid-cols-2 lg:pt-[50px]">
          <div>
            <div className="pb-[25px] md:pb-2.5 lg:pb-[25px]">
              <h2 className={subheading}>Project highlights</h2>
              <p>{project.highlightsText}</p>
            </div>
            <ul>
              {project.highlights.map((item) => (
                <li key={item} className="flex items-center gap-[5px] text-ink not-last:mb-[5px]">
                  <svg viewBox="0 0 5 6" className="size-[6px] shrink-0 fill-current" aria-hidden="true">
                    <path d="M5 3 0 6V0z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[645/412] overflow-hidden rounded-[20px]">
            <Image
              src={project.highlightImage}
              alt={`${project.title} by Awan Real Estate`}
              fill
              sizes="(min-width: 992px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="pt-[50px] lg:pt-[100px]">
          <h2 className="mb-[30px] text-[30px] xl:mb-[35px] xl:text-[36px]">Features and amenities</h2>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-white sm:grid-cols-3 lg:grid-cols-6">
            {project.amenities.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="group bg-mist px-3 py-5 text-center sm:p-[25px] md:p-[30px] lg:px-2.5 lg:pt-[54px] lg:pb-[60px] xl:px-[30px]"
              >
                <span className="mx-auto flex size-[60px] items-center justify-center rounded-full border border-[#ddd] text-ink transition duration-300 group-hover:border-transparent group-hover:bg-brand sm:size-[100px]">
                  <Icon className="size-[26px] sm:size-10" strokeWidth={1.25} aria-hidden="true" />
                </span>
                <span className="inline-block pt-2.5 text-[15px] leading-tight font-semibold text-ink sm:text-[18px]">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
