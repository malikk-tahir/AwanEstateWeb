import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "light" | "dark";
  width?: number;
  className?: string;
  preload?: boolean;
};

const LOGO_RATIO = 412 / 1200;

export function Logo({ tone = "dark", width = 163, className, preload }: LogoProps) {
  return (
    <Link href="/#home" className={cn("inline-block", className)} aria-label={`${siteConfig.name} home`}>
      <Image
        src={tone === "light" ? "/awan-logo-white.png" : "/awan-logo.png"}
        alt={siteConfig.legalName}
        width={width}
        height={Math.round(width * LOGO_RATIO)}
        preload={preload}
        className="h-auto max-w-full"
      />
    </Link>
  );
}
