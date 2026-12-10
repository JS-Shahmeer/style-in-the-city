"use client";

import React from "react";
import { Link } from "@/lib/router";
import { cn } from "@/lib/utils";

/**
 * The studio logo: the SC monogram above "Style In The City Studio".
 * Black on light backgrounds, white on dark ones (the footer).
 */
export default function Wordmark({ tone = "light", className, logoClassName }) {
  const dark = tone === "dark";

  return (
    <Link
      to="/"
      aria-label="Style In The City Studio — home"
      className={cn("block shrink-0 leading-none", className)}
    >
      <img
        src={dark ? "/brand/logo-white.png" : "/brand/logo-black.png"}
        alt="Style In The City Studio"
        width={400}
        height={251}
        className={cn("h-14 w-auto sm:h-16", logoClassName)}
      />
    </Link>
  );
}
