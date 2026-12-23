"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";

import { Blocks, Crab, Terminal, Website } from "@/components/hero/artwork";
import { cn } from "@/lib/utils";

const artworks = [
  {
    name: "Crab",
    Art: Crab,
    className: "bg-poster-blue shadow-poster-yellow",
  },
  {
    name: "Blocks",
    Art: Blocks,
    className: "bg-poster-yellow shadow-poster-orange",
  },
  {
    name: "Terminal",
    Art: Terminal,
    className: "bg-poster-orange shadow-poster-blue",
  },
  {
    name: "Website",
    Art: Website,
    className: "bg-poster-red shadow-white",
  },
];

export function Portrait() {
  const [index, setIndex] = useState(0);
  const { name, Art, className } = artworks[index];

  return (
    <button
      type="button"
      onClick={() => setIndex((index + 1) % artworks.length)}
      aria-label={`${name} artwork. Show the next one.`}
      className="group relative block size-full transition-transform duration-300 hover:scale-105 active:scale-95"
    >
      <span
        className={cn(
          "block size-full border-4 border-black hard-shadow",
          className,
        )}
      >
        {/* The key restarts the pop animation each time the artwork changes. */}
        <span key={name} className="block size-full animate-pop">
          <Art />
        </span>
      </span>
      <span className="absolute inset-x-0 -bottom-3 mx-auto flex w-max items-center gap-1.5 border-2 border-black bg-white px-2 py-0.5 font-mono text-xs font-bold text-black uppercase transition-colors group-hover:bg-poster-yellow">
        <RefreshCw className="size-3" aria-hidden />
        {name}
      </span>
    </button>
  );
}
