import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Crab } from "@/components/hero/artwork";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section>
      <div className="flex flex-col items-center text-center">
        <div className="size-48 border-4 border-black bg-poster-blue hard-shadow shadow-poster-yellow sm:size-64">
          <Crab />
        </div>
        <h1 className="mt-12 font-heading text-5xl leading-none tracking-heading text-balance uppercase sm:text-7xl">
          Page not found
        </h1>
        <p className="mt-4 text-muted-foreground sm:text-lg">
          The link may be old or mistyped.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft /> Back to home
          </Link>
        </Button>
      </div>
    </Section>
  );
}
