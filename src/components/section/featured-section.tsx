import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

// Big showcase for the main project: side-by-side video, stats and links.
export default function FeaturedSection() {
  const f = DATA.featured;
  return (
    <div className="flex flex-col gap-y-6">
      <div className="flex flex-col gap-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-500">
          Featured project
        </span>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          {f.title}
        </h2>
        <p className="text-muted-foreground text-balance">{f.subtitle}</p>
      </div>

      {/* Video with an animated gradient border. Breaks out wider than the text column on large screens. */}
      <div className="relative left-1/2 -translate-x-1/2 w-[min(calc(100vw-2rem),58rem)]">
        <div className="glow-border rounded-2xl p-[2px] shadow-2xl shadow-sky-500/20">
          <div className="relative overflow-hidden rounded-[14px] bg-black">
            <video
              src={f.video}
              poster={f.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full aspect-[32/9] object-cover"
            />
            <span className="absolute left-3 bottom-3 rounded-full bg-red-500/90 px-3 py-1 text-[11px] font-semibold text-white shadow">
              {f.leftLabel}
            </span>
            <span className="absolute right-3 bottom-3 rounded-full bg-emerald-500/90 px-3 py-1 text-[11px] font-semibold text-white shadow">
              {f.rightLabel}
            </span>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {f.caption}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {f.stats.map((s) => (
          <div
            key={s.label}
            className="stat-card rounded-xl border bg-card p-4 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="text-lg font-bold tracking-tight bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
              {s.value}
            </div>
            <div className="mt-1 text-[11px] leading-snug text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {f.links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              i === 0
                ? "inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                : "inline-flex items-center gap-1 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
            }
          >
            {l.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  );
}
