import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-wide mb-[30px] 3xl:px-5 min-[1800px]:px-0">
      <div className="relative isolate overflow-hidden py-[70px] md:mx-2.5 md:rounded-[20px] md:pt-[50px] md:pb-[150px] lg:mx-[15px] lg:pt-[100px] lg:pb-[200px] xl:mx-0 xl:pt-[150px] xl:pb-[300px] 3xl:mx-[30px] min-[1800px]:mx-0">
        <div data-fixed-bg aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-full">
          <Image src="/contect-bg.webp" alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#fff_25%,rgb(255_255_255/0)_80%)]"
        />
        <div aria-hidden="true" className="absolute bottom-0 left-0 -z-10 w-full">
          <Image src="/contect-shape.webp" alt="" width={1860} height={64} className="h-auto w-full" />
        </div>

        <div className="container-site">
          <div className="relative isolate overflow-hidden rounded-[20px] bg-brand px-[15px] py-10 sm:px-[30px] sm:py-[50px] md:px-2.5 md:py-[60px]">
            <div aria-hidden="true" className="absolute top-0 left-0 -z-10">
              <Image data-fade="top" data-offset="50" src="/contect-shape-2.webp" alt="" width={1320} height={155} />
            </div>

            <div className="mx-auto md:w-10/12 xl:w-8/12">
              <SectionHeading
                id="contact-title"
                subtitle="Fast request"
                className="mb-[30px] text-center md:mb-[45px] xl:mb-[65px]"
              >
                Expert guidance for residential, commercial <em className="ml-0">properties.</em>
              </SectionHeading>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
