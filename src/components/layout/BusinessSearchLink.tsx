"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function BusinessSearchLink() {
  // Native fragment navigation focuses the existing field and preserves any typed name.
  return usePathname() === "/" ? (
    <a href="#business-search">Get started</a>
  ) : (
    <Link href="/#business-search">Get started</Link>
  );
}
