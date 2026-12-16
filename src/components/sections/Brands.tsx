import { brands, type Brand } from "@/data/brands";

function BrandMark({ brand }: { brand: Brand }) {
  const Icon = brand.icon;
  return (
    <div className="mx-2.5 flex h-[90px] items-center justify-center gap-2.5 rounded-[15px] px-5 text-ink transition duration-300 hover:bg-ink hover:text-white lg:h-[100px] xl:h-[140px]">
      <Icon className="size-10 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span className="text-left leading-none">
        <span className="block text-[17px] font-bold tracking-[-0.02em] whitespace-nowrap uppercase">
          {brand.name}
        </span>
        <span className="block pt-1 text-[9px] tracking-[0.12em] whitespace-nowrap uppercase opacity-70">
          {brand.tagline}
        </span>
      </span>
    </div>
  );
}

/** Continuously scrolling logo strip (tp-brand-area). Pauses on hover. */
export function Brands() {
  return (
    <section aria-label="Partners" className="pb-[70px] md:pb-[100px] xl:pb-[150px]">
      <div className="container-site overflow-hidden">
        <ul className="group flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...brands, ...brands].map((brand, index) => (
            <li
              key={`${brand.name}-${index}`}
              aria-hidden={index >= brands.length ? true : undefined}
              className="w-[50vw] shrink-0 sm:w-[180px] lg:w-[240px] xl:w-[221px] 2xl:w-[221px]"
            >
              <BrandMark brand={brand} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
