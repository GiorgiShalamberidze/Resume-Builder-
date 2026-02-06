"use client";

import * as React from "react";

type Props = React.ComponentPropsWithoutRef<"textarea">;

export function Textarea({ className, ...props }: Props) {
  return (
    <textarea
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

