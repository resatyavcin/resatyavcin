import { loadArticleFeed } from "@/lib/article-feed"

export const dynamic = "force-dynamic"

export async function GET() {
  const feed = await loadArticleFeed()
  return Response.json(feed, {
    status: feed.status === "error" ? 503 : 200,
    headers: { "Cache-Control": "no-store" },
  })
}
