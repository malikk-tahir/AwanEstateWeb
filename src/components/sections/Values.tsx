import Image from "next/image";
import { values, type Value } from "@/data/highlights";
import { cn, indexLabel } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ValueItem({ value, index, className }: { value: Value; index: number; className?: string }) {
  const Icon = value.icon;
  return (
    <li
      className={cn(
        "group -mb-px -ml-px h-full w-full border border-white/10 p-5 sm:p-[30px] xl:px-[45px] xl:pt-[60px] xl:pb-[45px]",
        className,
      )}
    >
      <div className="mb-[25px] flex items-center justify-between">
        <span className="flex size-[60px] items-center justify-center rounded-full bg-brand text-ink transition duration-300 group-hover:bg-white">
          <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="text-[18px] font-medium text-white/60 transition duration-300 group-hover:text-white">
          {indexLabel(index)}
        </span>
      </div>
      <h3 className="mb-[5px] text-[18px] text-white xl:text-[20px]">{value.title}</h3>
      <p className="text-white/60">{value.description}</p>
    </li>
  );
}

/** Empty cell that creates the reference's staggered grid on tablet and up. */
function Spacer() {
  return <li aria-hidden="true" className="hidden md:block" />;
}

export function Values() {
  const [first, second, third, fourth] = values;

  return (
    <section id="values" aria-labelledby="values-title" className="container-wide 3xl:px-5 min-[1800px]:px-0">
      <div className="relative isolate overflow-hidden px-3 pt-[70px] md:rounded-[20px] md:px-0 md:pt-0">
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <Image src="/feature-bg.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/65" />

        <div className="grid lg:grid-cols-12 lg:gap-x-7.5">
          <SectionHeading
            id="values-title"
            subtitle="Our values"
            tone="light"
            className="pb-[45px] md:pt-[100px] md:pl-[50px] lg:col-span-5 xl:col-start-2 xl:pt-[150px] xl:pl-0 3xl:pl-[125px]"
          >
            Where quality, trust and <em className="ml-0">community meet</em>
          </SectionHeading>

          <div className="lg:col-span-7 xl:col-span-6">
            <ul className="grid border-l border-white/10 md:grid-cols-2">
              <ValueItem value={first} index={0} className="2xl:pt-[145px]" />
              <Spacer />
              <ValueItem value={second} index={1} />
              <ValueItem value={third} index={2} />
              <Spacer />
              <ValueItem value={fourth} index={3} className="2xl:pb-[145px]" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
