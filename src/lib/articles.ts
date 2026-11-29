export type ArticleCategory = "writing" | "reading"
export type Article = {
  id: string
  title: string
  url: string
  category: ArticleCategory
  description?: string
  author?: string
}
export type ArticleFeed = {
  articles: Article[]
  status: "ready" | "error"
}

export function getArticleLink(value: string) {
  try {
    const url = new URL(value)
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null
    return { href: url.href, source: url.hostname.replace(/^www\./, "") }
  } catch {
    return null
  }
}

export function parseArticles(data: unknown): Article[] {
  if (!data || typeof data !== "object" || !("articles" in data) || !Array.isArray(data.articles)) {
    throw new Error("JSON must contain an articles array")
  }
  const ids = new Set<string>()
  return data.articles.map((item: unknown) => {
    if (!item || typeof item !== "object") throw new Error("Invalid article")
    const entry = item as Record<string, unknown>
    if (
      typeof entry.id !== "string" || !entry.id.trim() || ids.has(entry.id.trim()) ||
      typeof entry.title !== "string" || !entry.title.trim() ||
      typeof entry.url !== "string" || !getArticleLink(entry.url) ||
      (entry.category !== "writing" && entry.category !== "reading") ||
      (entry.description !== undefined && typeof entry.description !== "string") ||
      (entry.author !== undefined && typeof entry.author !== "string")
    ) throw new Error("Invalid article fields or duplicate id")
    ids.add(entry.id.trim())
    return {
      id: entry.id.trim(),
      title: entry.title.trim(),
      url: entry.url.trim(),
      category: entry.category,
      ...(typeof entry.description === "string" ? { description: entry.description.trim() } : {}),
      ...(typeof entry.author === "string" ? { author: entry.author.trim() } : {}),
    }
  })
}

export function getLatestGistUrl(value: string) {
  const url = new URL(value.trim())
  if (url.protocol !== "https:" || url.hostname !== "gist.githubusercontent.com" || url.username || url.password || url.port) {
    throw new Error("Use a gist.githubusercontent.com Raw URL")
  }
  const parts = url.pathname.split("/").filter(Boolean)
  // Raw buttons can include a revision hash. Remove it to follow future edits.
  if (parts.length === 5 && /^[a-f0-9]{40}$/i.test(parts[3])) parts.splice(3, 1)
  if (parts.length !== 4 || parts[2] !== "raw" || !parts[3].endsWith(".json")) {
    throw new Error("Use the Raw URL of a JSON file")
  }
  url.pathname = "/" + parts.join("/")
  url.search = ""
  url.hash = ""
  return url.href
}
