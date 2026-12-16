import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { aboutBadges } from "@/data/highlights";
import { Button, ArrowIcon } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const badgeBase =
  "flex size-[150px] items-center justify-center rounded-full text-center transition-all duration-300 lg:size-[180px]";

function BadgeContent({ label, value }: { label: string; value: string }) {
  return (
    <div className="-translate-y-0.5">
      <span className="block text-[20px] leading-none font-medium tracking-[-0.03em] lg:text-[24px]">
        {label}
      </span>
      <span className="block pt-1 text-[30px] leading-[1.1] font-semibold tracking-[-0.03em] lg:text-[36px]">
        {value}
      </span>
    </div>
  );
}

export function About() {
  const [first, second] = aboutBadges;

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-20 md:py-[100px] xl:py-[145px]">
      <div
        aria-hidden="true"
        data-fade="right"
        data-delay="0.8"
        className="absolute right-0 bottom-[150px] hidden md:block"
      >
        <Image src="/about-shape.webp" alt="" width={292} height={559} />
      </div>

      <div className="container-site">
        <div className="grid gap-x-7.5 pb-10 md:grid-cols-12 lg:pb-[50px] xl:pb-[65px]">
          <SectionHeading
            id="about-title"
            subtitle="About us"
            className="md:col-span-7 xl:col-span-8"
          >
            We build landmark real estate <br />
            projects that bring enduring <br />
            value to <em className="ml-0">every client</em>
          </SectionHeading>

          <div
            data-fade="right"
            data-delay="0.6"
            className="group/badges isolate flex items-center pt-[15px] md:col-span-5 md:justify-end xl:col-span-4"
          >
            <div
              className={`${badgeBase} relative z-[2] -mr-[55px] bg-brand text-ink group-hover/badges:z-0 group-hover/badges:-mr-[80px] group-hover/badges:bg-mist group-hover/badges:opacity-80 md:group-hover/badges:-mr-[150px] lg:group-hover/badges:-mr-[180px]`}
            >
              <BadgeContent {...first} />
            </div>
            <div
              className={`${badgeBase} relative z-[1] bg-mist text-body opacity-80 group-hover/badges:-translate-x-[65px] group-hover/badges:bg-brand group-hover/badges:text-ink group-hover/badges:opacity-100 md:group-hover/badges:-translate-x-[80px] lg:group-hover/badges:-translate-x-[120px]`}
            >
              <BadgeContent {...second} />
            </div>
          </div>
        </div>

        <div className="grid gap-x-7.5 lg:grid-cols-2">
          <div className="mb-[30px] flex overflow-hidden rounded-[10px] bg-ink max-sm:flex-col lg:mb-0 lg:ml-[max(-350px,calc((960px-100vw)/2+3px))] xl:ml-[max(-270px,calc((1140px-100vw)/2+3px))] 2xl:ml-[max(-270px,calc((1350px-100vw)/2+3px))]">
            <div className="overflow-hidden sm:max-lg:w-1/2 sm:max-lg:shrink-0 lg:min-w-0 lg:basis-[578px]">
              <Image
                data-zoom-in
                src="/about-thumb.webp"
                alt="Residential building exterior"
                width={578}
                height={447}
                sizes="(min-width: 992px) 578px, (min-width: 576px) 50vw, 100vw"
                className="h-auto w-full sm:h-full sm:object-cover"
              />
            </div>
            <div className="flex w-full flex-col items-center justify-center px-4 pt-[30px] pb-[15px] text-center md:py-0 lg:w-auto lg:shrink-0 lg:grow lg:basis-[230px]">
              <Link
                href="#projects"
                aria-label="View our projects"
                className="relative inline-flex size-[60px] items-center justify-center rounded-full bg-white text-ink shadow-[0_0_25px_-10px_rgb(0_0_0/0.15)] transition duration-300 after:absolute after:inset-0 after:animate-ring after:rounded-full after:border after:border-white/50 hover:bg-brand md:size-20"
              >
                <ArrowIcon className="size-4" />
              </Link>
              <p className="pt-2.5 text-[20px] leading-[1.2] font-semibold tracking-[-0.02em] text-white md:pt-[25px] lg:pt-10 lg:text-[26px]">
                We build <br />
                modern living
              </p>
            </div>
          </div>

          <div className="relative z-[1] xl:ml-[35px] 2xl:pl-[50px]">
            <div data-fade data-delay="0.1" className="mb-5 border-b border-black/10 pb-5 lg:pb-[30px] xl:mb-[35px] xl:pb-[65px]">
              <p className="mb-2.5 md:mb-5 lg:mb-[15px] xl:mb-[30px]">
                {siteConfig.legalName} is a real estate company dedicated to dependable property
                solutions. Our team specialises in property development, construction, sales and
                investment advisory, with a clear focus on quality and long-term value. By combining
                market knowledge with a client-first approach, we help families and investors move
                forward with confidence.
              </p>
              <p className="relative isolate inline-block text-base font-semibold text-ink before:absolute before:inset-x-0 before:bottom-0.5 before:-z-10 before:h-[3px] before:bg-brand">
                Let&rsquo;s shape something remarkable!
              </p>
            </div>

            <div data-fade data-delay="0.3" className="grid items-center gap-x-7.5 md:grid-cols-2">
              <p className="mb-[15px] leading-[26px] md:mb-0">
                Have a question? Our team is always happy to help.
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center font-semibold text-ink hover:underline"
              >
                <span className="mr-2.5 flex size-[38px] shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>

            <div data-fade data-delay="0.3" data-ease="bounce" className="pt-[25px] xl:pt-10">
              <Button href="#services">Our services</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
