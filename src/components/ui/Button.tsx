import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  sky: "bg-sky text-ink",
  ink: "bg-ink text-paper",
} as const;

interface BaseProps {
  variant?: keyof typeof VARIANTS;
}

type LinkProps = BaseProps & { href: string } & ComponentPropsWithoutRef<"a">;
type ButtonProps = BaseProps & {
  href?: undefined;
} & ComponentPropsWithoutRef<"button">;

/** Renders a link when given an `href`, otherwise a button. */
export default function Button({
  variant = "sky",
  className,
  ...props
}: LinkProps | ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 px-6.5 py-3.5 font-bold transition-transform duration-200 active:scale-[0.97] disabled:cursor-default motion-reduce:transition-none",
    VARIANTS[variant],
    className,
  );

  if (props.href !== undefined) {
    return <a {...props} className={classes} />;
  }
  return <button type="button" {...props} className={classes} />;
}
