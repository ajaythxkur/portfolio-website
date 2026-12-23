"use client";

import { Mail, Menu, X } from "lucide-react";
import { useState } from "react";

import { SectionLink } from "@/components/section-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useActiveSection } from "@/components/use-active-section";
import { navItems, site } from "@/content/site";

const sectionIds = navItems.map((item) => item.id);

export function SiteHeader() {
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-border bg-background px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 sm:h-20">
        <SectionLink
          sectionId="home"
          className="font-heading text-2xl leading-none tracking-heading uppercase transition-colors hover:text-primary sm:text-3xl"
        >
          {site.name}
        </SectionLink>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <SectionLink
                  sectionId={item.id}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className="block px-3 py-2 font-mono text-xs font-bold tracking-widest uppercase transition-colors hover:text-primary aria-[current=location]:bg-primary aria-[current=location]:text-primary-foreground"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild variant="accent" size="sm" className="hidden sm:inline-flex">
            <a href={`mailto:${site.email}`}>
              <Mail /> Email me
            </a>
          </Button>
          <MobileMenu activeId={activeId} />
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ activeId }: { activeId: string | null }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent
        showCloseButton={false}
        // Black focus outlines: the default blue is hard to see on yellow.
        className="gap-0 overflow-y-auto border-l-4 border-black bg-primary text-primary-foreground [--ring:#000000] data-[side=right]:w-[85%] data-[side=right]:border-l-4"
      >
        <div className="flex h-20 shrink-0 items-center justify-between px-6">
          <SheetTitle className="text-2xl leading-none font-normal tracking-heading text-primary-foreground uppercase">
            {site.name}
          </SheetTitle>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              className="hover:bg-black hover:text-white"
            >
              <X />
            </Button>
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">
          Links to each section of this page.
        </SheetDescription>

        <nav aria-label="Mobile">
          <ul className="border-t-4 border-black">
            {navItems.map((item) => (
              <li key={item.id} className="border-b-4 border-black">
                <SectionLink
                  sectionId={item.id}
                  onClick={close}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className="block px-6 py-4 font-heading text-3xl leading-none tracking-heading uppercase -outline-offset-4 transition-colors hover:bg-black hover:text-primary aria-[current=location]:bg-black aria-[current=location]:text-primary"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto p-6">
          <Button
            asChild
            variant="accent"
            size="lg"
            className="w-full shadow-black"
          >
            <a href={`mailto:${site.email}`}>
              <Mail /> Email me
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
