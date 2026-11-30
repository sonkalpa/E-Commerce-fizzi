import React from "react";
import Link from "next/link";
import { FizziLogo } from "@/components/FizziLogo";

type Props = {};

export default function Header({}: Props) {
  return (
    <header className="-mb-28 flex justify-center py-4">
      <Link
        href="/"
        className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-800 focus-visible:ring-offset-4 focus-visible:ring-offset-yellow-300"
      >
        <FizziLogo className="z-10 h-20 text-sky-800" />
      </Link>
    </header>
  );
}
