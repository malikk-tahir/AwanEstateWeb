import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "brand" | "white" | "black" | "outline" | "outline-white";

const variantClass: Record<Variant, string> = {
  brand: "",
  white: "btn-white",
  black: "btn-black",
  outline: "btn-outline",
  "outline-white": "btn-outline-white",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkProps | NativeButtonProps;

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M.75 10.75l10-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M.75.75h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      <span className="btn-icon">
        <ArrowIcon />
      </span>
    </>
  );
}

/** Pill button from the reference: label + dot that grows into an arrow on hover. */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { children, variant = "brand", className, ...rest } = props;
    return (
      <Link className={cn("btn", variantClass[variant], className)} {...rest}>
        <Inner>{children}</Inner>
      </Link>
    );
  }
  const { children, variant = "brand", className, type = "button", ...rest } = props;
  return (
    <button type={type} className={cn("btn", variantClass[variant], className)} {...rest}>
      <Inner>{children}</Inner>
    </button>
  );
}
