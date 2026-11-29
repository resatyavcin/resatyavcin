import Link from "next/link"
import { SITE } from "@/lib/site"

export default function NotFound() {
  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-semibold text-primary">{SITE.name}</p>
      <h1 className="font-display text-2xl font-bold">Sayfa bulunamadı</h1>
      <p className="text-sm text-muted-foreground">Bu adreste bir sayfa bulunmuyor.</p>
      <Link href="/" className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        Ana sayfaya dön
      </Link>
    </main>
  )
}
