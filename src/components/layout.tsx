import type { PropsWithChildren } from "react";
import Header from "./Header";

export function Layout({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl dark:bg-sky-500/15" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/10" />
        <div className="absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-amber-400/15 blur-3xl dark:bg-amber-400/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="container mx-auto flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-border/60 py-8 backdrop-blur-sm">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>Made with 💗 by Sanjoy-droid</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
