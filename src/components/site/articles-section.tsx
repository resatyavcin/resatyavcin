"use client"

import { useEffect, useId, useState } from "react"
import { ArrowUpRight, BookOpen, Bookmark, PenLine } from "lucide-react"
import { getArticleLink, parseArticles, type ArticleCategory, type ArticleFeed } from "@/lib/articles"
import { cn } from "@/lib/utils"

const FILTERS = [
  { id: "all", label: "Tümü" },
  { id: "writing", label: "Yazılarım" },
  { id: "reading", label: "Okuma listem" },
] as const

export function ArticlesSection({ initialFeed, live }: { initialFeed: ArticleFeed; live: boolean }) {
  const [feed, setFeed] = useState(initialFeed)
  const [filter, setFilter] = useState<"all" | ArticleCategory>("all")
  const sectionId = useId()
  const visibleArticles = feed.articles.filter((article) => filter === "all" || article.category === filter)

  useEffect(() => {
    if (!live) return
    let disposed = false
    let pending: AbortController | null = null

    async function refresh() {
      if (document.hidden || pending) return
      const controller = new AbortController()
      pending = controller
      const timeout = window.setTimeout(() => controller.abort(), 8000)
      try {
        const response = await fetch("/api/articles", { cache: "no-store", signal: controller.signal })
        if (!response.ok) throw new Error("Feed unavailable")
        const articles = parseArticles(await response.json())
        if (!disposed) setFeed({ articles, status: "ready" })
      } catch {
        // Preserve the last successful list during network or JSON errors.
        if (!disposed) setFeed((current) => ({ ...current, status: "error" }))
      } finally {
        window.clearTimeout(timeout)
        pending = null
      }
    }

    const onVisible = () => { if (!document.hidden) void refresh() }
    void refresh()
    const interval = window.setInterval(() => { void refresh() }, 60_000)
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      disposed = true
      pending?.abort()
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [live])

  return (
    <section aria-labelledby={`${sectionId}-heading`} className="px-4 pt-3 pb-10">
      <div className="mb-5">
        <h2 id={`${sectionId}-heading`} className="font-display text-xl font-bold tracking-tight">Yazılar & okumalar</h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">Yazdıklarım, öğrendiklerim ve okumaya değer bulduklarım.</p>
      </div>
      <div role="group" aria-label="Yazıları filtrele" className="mb-5 grid grid-cols-3 gap-1 rounded-2xl bg-muted/60 p-1 ring-1 ring-border/60 sm:max-w-sm">
        {FILTERS.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} aria-controls={`${sectionId}-results`} onClick={() => setFilter(id)}
            className={cn("min-h-10 rounded-xl px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-[13px]",
              filter === id ? "bg-card text-foreground shadow-sm ring-1 ring-border/60" : "text-muted-foreground hover:bg-card/50 hover:text-foreground")}>
            {label}
          </button>
        ))}
      </div>
      <p role="status" className={feed.status === "error" ? "mb-4 text-xs leading-relaxed text-muted-foreground" : "sr-only"}>
        {feed.status === "error"
          ? feed.articles.length ? "Güncellemeler şu anda alınamıyor. Son yüklenen yazılar gösteriliyor." : "Yazılar şu anda yüklenemiyor. Biraz sonra tekrar denenecek."
          : `${visibleArticles.length} bağlantı gösteriliyor.`}
      </p>
      <div id={`${sectionId}-results`}>
        {visibleArticles.length ? (
          <ul className="grid gap-3">
            {visibleArticles.map((article) => {
              const link = getArticleLink(article.url)
              if (!link) return null
              const Icon = article.category === "writing" ? PenLine : Bookmark
              return (
                <li key={article.id}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded-2xl border border-border/70 bg-card/60 p-4 transition-colors hover:border-foreground/20 hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-5">
                    <div className="min-w-0 flex-1">
                      <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
                        <span className={cn("inline-flex items-center gap-1.5 font-medium", article.category === "writing" && "text-indigo")}><Icon className="size-3.5" aria-hidden />{article.category === "writing" ? "Yazım" : "Okuma listem"}</span>
                        <span aria-hidden>·</span><span className="[overflow-wrap:anywhere]">{link.source}</span>
                      </div>
                      <h3 className="font-display text-[15px] leading-snug font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-base">{article.title}</h3>
                      {article.description ? <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{article.description}</p> : null}
                      {article.author ? <p className="mt-3 text-xs text-muted-foreground [overflow-wrap:anywhere]">{article.author}</p> : null}
                    </div>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-hover:bg-foreground group-hover:text-background"><ArrowUpRight className="size-4" aria-hidden /></span>
                    <span className="sr-only">Yeni sekmede açılır</span>
                  </a>
                </li>
              )
            })}
          </ul>
        ) : feed.status !== "error" ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-card/30 px-5 py-9 text-center">
            <BookOpen className="mb-4 size-6 text-muted-foreground" aria-hidden />
            <h3 className="text-sm font-semibold">Henüz bir yazı paylaşılmadı</h3>
            <p className="mt-1.5 text-xs text-muted-foreground">Bu bölümdeki yeni paylaşımlar burada görünecek.</p>
          </div>
        ) : null}
      </div>
    </section>
  )
}
