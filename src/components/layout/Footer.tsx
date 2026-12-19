import Link from "next/link";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/data/navigation";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";

type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
  className: string;
};

const columns: FooterColumn[] = [
  {
    title: "Explore",
    links: mainNav.filter((item) => item.href !== "/#home"),
    className: "sm:col-span-4 md:col-span-5 lg:col-span-2",
  },
  {
    title: "Services",
    links: services.map((service) => ({ label: service.title, href: "/#services" })),
    className: "sm:col-span-8 md:col-span-7 lg:col-span-3",
  },
  {
    title: "Properties",
    links: projects.map((project) => ({ label: project.category, href: `/projects/${project.slug}` })),
    className: "sm:col-span-4 md:col-span-5 lg:col-span-2",
  },
];

export function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden bg-mist pt-[60px] pb-10 sm:pt-[115px] md:rounded-t-[20px] 3xl:mx-5 3xl:mb-5 3xl:rounded-[20px] min-[1800px]:mx-[30px] min-[1800px]:mb-[30px]">
      <div className="container-site relative z-[2]">
        <div className="grid gap-x-7.5 pb-10 sm:grid-cols-12 md:pb-[65px]">
          <div data-fade data-delay="0.1" className="mb-[30px] sm:col-span-8 md:col-span-7 lg:col-span-5">
            <div className="mb-5 md:mb-[45px]">
              <h2 className="mb-2.5 text-[30px] font-medium md:mb-5 md:text-[40px]">Have questions?</h2>
              <p className="text-[18px] leading-[1.5] font-medium tracking-[-0.01em] text-ink md:text-[20px] xl:text-[24px]">
                Email us on{" "}
                <a href={`mailto:${contact.email}`} className="underline transition hover:text-brand">
                  {contact.email}
                </a>{" "}
                <br className="max-sm:hidden" />
                or submit{" "}
                <Link href="#contact" className="underline transition hover:text-brand">
                  an inquiry
                </Link>{" "}
                form.
              </p>
            </div>
            <SocialLinks />
          </div>

          {columns.map((column, index) => (
            <nav
              key={column.title}
              aria-label={column.title}
              data-fade
              data-delay={String(0.2 + index * 0.1)}
              className={`mb-[30px] lg:mb-0 ${column.className}`}
            >
              <h2 className="mb-[25px] text-base tracking-normal text-body uppercase">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label} className="mb-2 md:mb-2.5">
                    <Link href={link.href} className="text-base font-semibold text-ink transition hover:text-brand md:text-[17px]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="grid items-center gap-x-7.5 sm:grid-cols-12">
          <div className="mb-[30px] flex justify-center sm:col-span-12 md:col-span-4 md:mb-0 xl:col-span-5">
            <Logo width={265} />
          </div>
          <address className="not-italic sm:col-span-7 md:col-span-4">
            <p className="mb-2.5 text-ink sm:mb-0">
              <span className="block">
                Phone:{" "}
                <a href={contact.phoneHref} className="font-medium hover:text-brand hover:underline">
                  {contact.phoneDisplay}
                </a>
              </span>
              <span className="block">{contact.addressLine1}</span>
              <span className="block">{contact.addressLine2}</span>
            </p>
          </address>
          <p className="text-ink sm:col-span-5 md:col-span-4 xl:col-span-3">
            &copy; {year} {siteConfig.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
