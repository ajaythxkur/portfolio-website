/** The yellow page margin and the black poster that every page sits on. */
export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh p-2.5 sm:p-4 md:p-6 lg:p-8">
      {/* overflow-clip, not hidden, so a sticky navbar still works inside. */}
      <div className="min-h-[calc(100svh-1.25rem)] overflow-clip bg-background hard-shadow-sm shadow-black/35 sm:hard-shadow-lg">
        {children}
      </div>
    </div>
  );
}
