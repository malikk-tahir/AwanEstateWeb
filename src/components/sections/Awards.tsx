import { Award } from "lucide-react";
import { awards, awardsTotal } from "@/data/awards";
import { AwardsList } from "./AwardsList";

const badge =
  "size-[200px] rounded-full text-center pt-[60px] md:size-[250px] md:pt-[75px] xl:size-[308px] xl:pt-[107px]";

export function Awards() {
  return (
    <section
      id="awards"
      aria-labelledby="awards-title"
      className="overflow-hidden py-[70px] md:py-[100px] xl:py-[150px]"
    >
      <h2 id="awards-title" className="sr-only">
        Awards
      </h2>
      <div className="container-site">
        <div className="grid gap-x-7.5 lg:grid-cols-12">
          <div className="mb-10 flex justify-center lg:col-span-4 lg:mb-0 lg:block">
            <div>
              <div className={`${badge} relative bg-mist`}>
                <Award
                  className="absolute top-[50px] left-1/2 size-[60px] -translate-x-1/2 text-ink max-md:top-[30px] max-md:size-[45px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <div
                className={`${badge} relative z-[1] -mt-[75px] bg-brand text-ink md:-mt-[120px] xl:-mt-[178px]`}
              >
                <p
                  data-count={awardsTotal}
                  className="mb-0 block text-[60px] leading-[50px] font-extrabold tracking-[-0.04em] tabular-nums text-ink md:text-[80px] md:leading-[60px] lg:text-[90px] lg:leading-[70px] xl:text-[120px] xl:leading-[90px]"
                >
                  {awardsTotal}
                </p>
                <span>Awards winning</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AwardsList awards={awards} />
          </div>
        </div>
      </div>
    </section>
  );
}
