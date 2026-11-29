import localArticles from "@/data/articles.json"
import { getLatestGistUrl, parseArticles, type ArticleFeed } from "@/lib/articles"
import { SITE } from "@/lib/site"

export async function loadArticleFeed(): Promise<ArticleFeed> {
  if (!SITE.articles.gistRawUrl.trim()) {
    return { articles: parseArticles(localArticles), status: "ready" }
  }
  try {
    const response = await fetch(getLatestGistUrl(SITE.articles.gistRawUrl), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "application/json" },
    })
    if (!response.ok) throw new Error(`Gist returned HTTP ${response.status}`)
    return { articles: parseArticles(await response.json()), status: "ready" }
  } catch {
    console.warn("Article feed could not be refreshed; check the Gist URL and JSON.")
    return { articles: [], status: "error" }
  }
}
