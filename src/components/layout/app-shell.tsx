export function AppShell({ children }: { children: React.ReactNode }) {
  return (
      <div data-vaul-drawer-wrapper="" className="relative h-dvh overflow-hidden bg-background">
        <div className="mx-auto flex h-full w-full max-w-[834px] flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </div>
      </div>
  )
}
