import Link from "next/link";
import { formatNewsDate, NEWS_ARTICLES } from "@/data/news";
import { appPath } from "@/lib/paths";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function NewsSection() {
  const [featured] = NEWS_ARTICLES;

  return (
    <section
      id="news"
      className="relative bg-ink-950 py-24 lg:py-32"
      aria-label="Новости и статьи"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <header className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
              Новости
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-white lg:text-5xl">
              Полезные материалы
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Разбираем выбор оборудования, типовые ошибки и практику эксплуатации —
            чтобы проектировать систему осознанно, до закупки.
          </p>
        </header>

        <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-900 to-ink-950 transition hover:border-accent-400/35 hover:shadow-[0_30px_80px_-30px_rgba(63,166,255,0.35)]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(55% 60% at 85% 20%, rgba(63,166,255,0.18), transparent 70%), radial-gradient(40% 50% at 10% 90%, rgba(80,150,255,0.08), transparent 70%)",
            }}
          />
          <div className="relative grid gap-8 p-7 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:p-10">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-white/45">
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-white/70">
                  {featured.category}
                </span>
                <time dateTime={featured.publishedAt}>
                  {formatNewsDate(featured.publishedAt)}
                </time>
                <span>{featured.readingTimeMin} мин чтения</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-white transition group-hover:text-accent-400/95 sm:text-3xl">
                <Link
                  href={appPath(`/news/${featured.slug}/`)}
                  className="outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-accent-400/60"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                {featured.excerpt}
              </p>
            </div>

            <Link
              href={appPath(`/news/${featured.slug}/`)}
              className="inline-flex w-fit items-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/90 transition hover:border-accent-400/50 hover:bg-accent-400/10 hover:text-white lg:shrink-0"
            >
              Читать статью
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition group-hover:border-accent-400/50 group-hover:text-accent-400">
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
