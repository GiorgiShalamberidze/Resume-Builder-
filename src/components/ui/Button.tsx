"use client";

import * as React from "react";

type Variant = "primary" | "secondary" | "danger";

type Props = React.ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
};

const variantClass: Record<Variant, string> = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-800 focus:ring-zinc-900/20 border-zinc-900",
  secondary:
    "bg-white text-zinc-900 hover:bg-zinc-50 focus:ring-zinc-900/10 border-zinc-200",
  danger:
    "bg-rose-600 text-white hover:bg-rose-500 focus:ring-rose-600/20 border-rose-600",
};

export function Button({
  className,
  variant = "secondary",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium shadow-sm",
        "outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
        variantClass[variant],
        className ?? "",
      ].join(" ")}
      {...props}
    />
  );
}

