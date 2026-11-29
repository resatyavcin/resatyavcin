"use client"

import { useState } from "react"
import Image, { type StaticImageData } from "next/image"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"

type UserAvatarProps = {
  src?: string | StaticImageData | null
  alt?: string
  /** Initials shown only when the photo is unavailable. */
  initials?: string
  className?: string
  size?: "default" | "sm" | "lg"
  sizes?: string
  /** Portrait photos: keep the face at the top of the circle. */
  focal?: "center" | "top"
}

/** First letters of first two words → "Ali Işık …" → "AI" */
export function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const letters = (parts.length >= 2 ? [parts[0], parts[1]] : [name]).map(
    (word) => {
      const ch = word.charAt(0)
      if (ch === "İ" || ch === "i" || ch === "ı") return "I"
      return ch.toLocaleUpperCase("tr-TR")
    }
  )
  return letters.join("").slice(0, 2)
}

export function UserAvatar({
  src,
  alt = "Profil",
  initials,
  className,
  size = "default",
  sizes,
  focal = "center",
}: UserAvatarProps) {
  const source = typeof src === "string" ? src : src?.src
  const [imageState, setImageState] = useState<{
    source: string
    status: "loaded" | "error"
  } | null>(null)
  const status = !source ? "error" : imageState?.source === source ? imageState.status : "loading"
  const resolvedInitials = initials ?? getInitials(alt)

  return (
    <Avatar
      size={size}
      aria-busy={status === "loading"}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
      className={cn(
        "overflow-hidden rounded-full bg-muted after:pointer-events-none after:rounded-full after:border-white/90 after:mix-blend-normal dark:after:mix-blend-normal",
        "shadow-sm ring-1 ring-black/5",
        className
      )}
    >
      {src && source && status !== "error" ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? (size === "sm" ? "24px" : size === "lg" ? "40px" : "32px")}
          loading="eager"
          fetchPriority="high"
          draggable={false}
          onLoad={() => setImageState({ source, status: "loaded" })}
          onError={() => setImageState({ source, status: "error" })}
          className={cn(
            "select-none rounded-full object-cover transition-opacity duration-200 motion-reduce:transition-none [-webkit-touch-callout:none] [-webkit-user-drag:none]",
            status === "loaded" ? "opacity-100" : "opacity-0",
            focal === "top" && "object-top"
          )}
        />
      ) : null}
      {status === "loading" ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 animate-pulse rounded-full bg-muted-foreground/20 motion-reduce:animate-none"
        />
      ) : null}
      {status === "error" ? (
        <span
          role="img"
          aria-label={alt}
          className={cn(
            "flex size-full items-center justify-center font-display font-semibold text-muted-foreground",
            size === "sm" ? "text-[9px]" : "text-sm"
          )}
        >
          <span aria-hidden>{resolvedInitials}</span>
        </span>
      ) : null}
    </Avatar>
  )
}
