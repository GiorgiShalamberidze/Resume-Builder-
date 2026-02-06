"use client";

import * as React from "react";

type Props = React.ComponentPropsWithoutRef<"input">;

export function Input({ className, ...props }: Props) {
  return (
    <input
      className={[
        "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm",
        "outline-none ring-0 focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/10",
        "placeholder:text-zinc-400",
        className ?? "",
      ].join(" ")}
      {...props}
    />
  );
}

