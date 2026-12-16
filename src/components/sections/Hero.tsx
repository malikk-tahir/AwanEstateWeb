import Image from "next/image";
import { siteConfig } from "@/config/site";
import { heroHighlights } from "@/data/highlights";
import { indexLabel } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden">
      <Image
        src="/hero-bg-long-1.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />

      <div className="container-site">
        <div className="pt-[130px] pb-[70px] md:pt-[200px] md:pb-[120px] lg:pt-[235px] lg:pb-[130px] xl:pb-[245px]">
          <div className="grid gap-x-7.5 md:grid-cols-12">
            <div className="md:col-span-5">
              <p
                data-fade
                className="mb-5 text-[20px] leading-[1.4] font-medium tracking-[-0.02em] text-white md:mb-[30px] md:text-[22px] lg:text-[24px]"
              >
                {siteConfig.tagline}
              </p>
              <div data-fade data-delay="0.2" data-ease="bounce">
                <Button href="#about" variant="outline-white">
                  Discover More
                </Button>
              </div>
            </div>
            <div className="text-right md:col-span-7">
              <h1
                data-split
                className="pt-[70px] text-[140px] leading-[60px] tracking-[-0.06em] text-white sm:text-[180px] md:pt-7 md:text-[230px] md:leading-[90px] lg:text-[220px] xl:pt-[45px] xl:text-[270px] xl:leading-[133px] 2xl:text-[320px]"
              >
                Real{" "}
                <em className="ml-2.5 inline-block font-serif text-[70px] tracking-[-0.02em] md:text-[100px] xl:text-[140px] 2xl:text-[160px]">
                  estate
                </em>
              </h1>
            </div>
          </div>
        </div>

        <ul data-fade className="grid items-end gap-x-7.5 lg:grid-cols-3">
          {heroHighlights.map((item, index) => (
            <li
              key={item.title}
              className="feature-card mb-5 md:mb-[30px]"
              data-active={index === 1 ? "true" : undefined}
            >
              <div className="flex gap-2.5 xl:gap-[15px]">
                <span className="feature-num">{indexLabel(index)}</span>
                <div className="translate-y-[3px]">
                  <h2 className="feature-title mb-[5px] text-[18px] leading-none md:text-[20px] xl:mb-[13px] xl:text-[24px]">
                    {item.title}
                  </h2>
                  <p className="feature-text">{item.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
