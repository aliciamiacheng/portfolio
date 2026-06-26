export default function Marquee({ items }: { items: string[] }) {
  const content = items.join("    ✦    ");

  return (
    <div className="overflow-hidden border-y border-ink/15 bg-ink py-3">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <span className="px-4 font-serif text-sm italic tracking-[0.1em] text-paper/90">
          {content}
        </span>
        <span className="px-4 font-serif text-sm italic tracking-[0.1em] text-paper/90">
          {content}
        </span>
      </div>
    </div>
  );
}
