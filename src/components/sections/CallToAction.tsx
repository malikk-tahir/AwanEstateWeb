import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="container-wide 3xl:px-5 min-[1800px]:px-0">
      <div className="relative isolate flex min-h-[500px] items-center overflow-hidden sm:min-h-[400px] md:min-h-[550px] md:rounded-[20px] lg:min-h-[650px] xl:min-h-[820px]">
        <Image src="/cta-bg.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgb(0_0_0/0)_0%,rgb(0_0_0/0.85)_100%)]"
        />
        {/* Blend mode sits on the wrapper so it composites with the photo below. */}
        <div aria-hidden="true" className="absolute top-0 left-0 h-full mix-blend-color-burn">
          <Image
            data-fade="left"
            data-offset="500"
            data-delay="0.1"
            src="/cta-shape-orange.webp"
            alt=""
            width={1288}
            height={820}
            className="h-full w-auto max-w-none"
          />
        </div>

        <div className="container-site relative z-[1] py-[70px]">
          <div className="lg:w-10/12 2xl:w-8/12">
            <div
              data-fade
              data-delay="0.2"
              className="mb-5 inline-block border-b border-white/55 pb-5 md:mb-12 md:pb-[33px]"
            >
              <h2
                id="cta-title"
                className="section-title text-[45px] leading-none tracking-[-0.03em] text-white md:text-[65px] xl:text-[80px]"
              >
                Find your{" "}
                <Image
                  src="/cta-grup-orange.webp"
                  alt=""
                  width={158}
                  height={60}
                  className="inline-block h-auto max-w-[28%] md:max-w-none"
                />{" "}
                next <br />
                dream <em>property</em>
              </h2>
            </div>
            <div data-fade data-delay="0.3" className="items-center gap-20 sm:flex">
              <p className="mb-5 text-white sm:mb-0">
                Residential, commercial and investment properties, <br className="max-md:hidden" />
                guided by the people who build them.
              </p>
              <div className="shrink-0">
                <Button href="#contact" variant="white">
                  Book a visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
