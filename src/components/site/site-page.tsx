import { SiteHeader } from "@/components/site/site-header";
import { Suspense } from "react";
import { ArticlesSection } from "@/components/site/articles-section";
import { loadArticleFeed } from "@/lib/article-feed";
import { SITE } from "@/lib/site";

async function ArticleFeed() {
  const feed = await loadArticleFeed();
  return <ArticlesSection initialFeed={feed} live={Boolean(SITE.articles.gistRawUrl.trim())} />;
}

export function SitePage() {
  return (
    <main className="flex min-h-full flex-col bg-background pt-[max(0.75rem,env(safe-area-inset-top))]">
      <SiteHeader />
      <Suspense fallback={<div role="status" className="mx-4 mb-10 rounded-2xl bg-muted/50 p-8 text-center text-sm text-muted-foreground">Yazılar yükleniyor…</div>}>
        <ArticleFeed />
      </Suspense>

      <footer className="mt-auto border-t border-border/60 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 font-display text-[13px] font-bold tracking-tight">
            {SITE.name}
          </span>
          <p className="text-right text-[11px] leading-relaxed text-muted-foreground">
            © {new Date().getFullYear()} Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </main>
  );
}
