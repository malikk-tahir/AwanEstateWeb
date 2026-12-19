import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

type Crumb = { label: string; href?: string };

type PageBannerProps = {
  title: string;
  image: string;
  crumbs: Crumb[];
};

/** Inner-page banner with breadcrumb (tp-breadcrumb-area in the reference). */
export function PageBanner({ title, image, crumbs }: PageBannerProps) {
  return (
    <section aria-label="Page banner" className="relative isolate overflow-hidden">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-30 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-black/55" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 -z-10 h-full opacity-45">
        <Image src="/cta-shape-orange.webp" alt="" width={1288} height={820} className="h-full w-auto max-w-none" />
      </div>

      <div className="container-site">
        <div className="flex min-h-[350px] flex-col justify-end pb-[50px] md:min-h-[430px] lg:min-h-[500px]">
          <nav
            aria-label="Breadcrumb"
            className="relative mb-[5px] pt-5 before:absolute before:top-0 before:left-0 before:h-px before:w-full before:bg-white/25 md:mb-[15px] lg:pt-[35px]"
          >
            <ol className="flex flex-wrap items-center gap-[15px] text-[15px] font-medium text-white md:text-[17px]">
              {crumbs.map((crumb, index) => (
                <Fragment key={crumb.label}>
                  {index > 0 && (
                    <li aria-hidden="true" className="text-white/70">
                      -
                    </li>
                  )}
                  <li>
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition hover:text-brand">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page">{crumb.label}</span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
          <p className="text-[50px] leading-[1.1] font-bold tracking-[-0.04em] text-white md:text-[60px] lg:text-[70px] xl:text-[80px]">
            {title}
          </p>
        </div>
      </div>
    </section>
  );
}
