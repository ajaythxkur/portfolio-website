function MarqueeItems({ items }: { items: string[] }) {
  return items.map((item) => (
    <li key={item} className="flex items-center gap-8 pr-8 whitespace-nowrap">
      {item}
      <span aria-hidden className="size-3 shrink-0 bg-black" />
    </li>
  ));
}

/** A looping strip of text. It pauses on hover and stays still for reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="group flex overflow-hidden border-y-4 border-black bg-poster-yellow py-2 font-heading text-lg tracking-wider text-black uppercase select-none sm:text-2xl">
      {/* Identical halves: moving by exactly one half makes the loop seamless. */}
      {[0, 1].map((half) => (
        <div
          key={half}
          aria-hidden={half === 1}
          className="flex shrink-0 animate-marquee group-hover:[animation-play-state:paused]"
        >
          <ul className="flex shrink-0">
            <MarqueeItems items={items} />
          </ul>
          {/* A second copy keeps each half wider than large screens. */}
          <ul aria-hidden className="flex shrink-0">
            <MarqueeItems items={items} />
          </ul>
        </div>
      ))}
    </div>
  );
}
