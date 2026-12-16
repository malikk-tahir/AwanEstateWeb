import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesAccordion } from "./ServicesAccordion";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="edge-gutter overflow-hidden bg-mist py-[70px] md:rounded-[20px] md:pt-[100px] md:pb-20 lg:py-[120px] xl:py-[145px]"
    >
      <div className="container-site">
        <div className="mb-[35px] grid items-end gap-x-7.5 sm:mb-10 md:grid-cols-12 lg:mb-[60px]">
          <SectionHeading id="services-title" subtitle="Our Services" className="md:col-span-7">
            Take a brief look at some of the services <em>we offer</em>
          </SectionHeading>
          <div data-fade data-delay="0.2" data-ease="bounce" className="flex pt-5 md:col-span-5 md:justify-end md:pt-0">
            <Button href="#contact" variant="white">
              Book a consultation
            </Button>
          </div>
        </div>

        <ServicesAccordion services={services} defaultOpen={1} />
      </div>
    </section>
  );
}
