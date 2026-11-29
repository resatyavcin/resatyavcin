"use client"

import Image from "next/image"
import { Birthstone_Bounce } from "next/font/google"
import { ContactActions } from "@/components/site/contact-actions"
import { UserAvatar } from "@/components/ui/user-avatar"
import { SITE } from "@/lib/site"
import profilePhoto from "@/public/avatar/pp.jpeg"
import headerPhoto from "@/public/header/hd.jpg"

const signatureFont = Birthstone_Bounce({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
})

export function SiteHeader() {
  return (
    <header className="relative px-4 pt-3 pb-6">
      <div
        className="relative h-36 overflow-hidden rounded-3xl bg-muted sm:h-40"
        aria-hidden
        onContextMenu={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
      >
        <Image
          src={headerPhoto}
          alt=""
          fill
          sizes="(max-width: 834px) calc(100vw - 32px), 802px"
          loading="eager"
          fetchPriority="high"
          draggable={false}
          className="select-none object-cover [-webkit-touch-callout:none] [-webkit-user-drag:none]"
        />
        <span
          className={`${signatureFont.className} pointer-events-none absolute right-4 bottom-3 select-none text-[28px] leading-none text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)] sm:right-5 sm:bottom-4 sm:text-[32px]`}
        >
          Reşat Yavçin
        </span>
      </div>
      <div className="relative z-10 -mt-10 flex flex-col items-center gap-1">
        <UserAvatar
          src={profilePhoto}
          alt={`${SITE.name} profil fotoğrafı`}
          initials={SITE.initials}
          sizes="80px"
          className="size-20 ring-[3px] ring-background"
        />
        <h1 className="mt-3 px-2 text-center font-display text-[1.65rem] leading-tight font-extrabold tracking-[-0.02em]">
          {SITE.name}
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          {SITE.tagline.text}{" "}
          <a
            href={SITE.tagline.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {SITE.tagline.link.label}
          </a>
        </p>
        <ContactActions />
      </div>
    </header>
  )
}
