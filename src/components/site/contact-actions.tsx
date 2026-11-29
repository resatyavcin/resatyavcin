import type { ReactNode } from "react"
import { Mail } from "lucide-react"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

function ContactAction({
  href,
  external = false,
  className,
  children,
}: {
  href?: string
  external?: boolean
  className: string
  children: ReactNode
}) {
  const classes = cn(
    "inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 font-display text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    className
  )

  if (!href) {
    return <button type="button" disabled className={classes}>{children}</button>
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={classes}
    >
      {children}
    </a>
  )
}

export function ContactActions() {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
      <ContactAction
        href={SITE.email ? `mailto:${SITE.email}` : undefined}
        className="bg-card text-foreground ring-1 ring-border/80 hover:bg-muted"
      >
        <Mail className="size-4" strokeWidth={2} aria-hidden />
        E-posta gönder
      </ContactAction>
      <ContactAction
        href={SITE.linkedinUrl || undefined}
        external
        className="bg-[#0A66C2] text-white hover:bg-[#004182] focus-visible:outline-[#0A66C2]"
      >
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
        LinkedIn
      </ContactAction>
    </div>
  )
}
