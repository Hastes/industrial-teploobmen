import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleContent } from "@/components/News/ArticleContent";
import { ArticleCta } from "@/components/News/ArticleCta";
import {
  formatNewsDate,
  getNewsArticle,
  NEWS_ARTICLES,
} from "@/data/news";
import { appPath } from "@/lib/paths";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getNewsArticle(params.slug);
  if (!article) return {};

  return {
    title: `${article.title} — БалтБизнесПром`,
    description: article.metaDescription,
  };
}

export default function NewsArticlePage({ params }: Props) {
  const article = getNewsArticle(params.slug);
  if (!article) notFound();

  return (
    <main className="min-h-[100dvh] bg-ink-950">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <Link
            href={appPath("/#news")}
            className="text-sm text-white/60 transition hover:text-white"
          >
            ← К новостям
          </Link>
          <Link
            href={appPath("/")}
            className="text-sm text-white/45 transition hover:text-white/80"
          >
            На главную
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-10 lg:px-10 lg:py-14">
        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-white/45">
          <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-white/70">
            {article.category}
          </span>
          <time dateTime={article.publishedAt}>
            {formatNewsDate(article.publishedAt)}
          </time>
          <span>{article.readingTimeMin} мин чтения</span>
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[42px]">
          {article.title}
        </h1>

        <ArticleContent blocks={article.blocks} />

        <ArticleCta />
      </article>
    </main>
  );
}
