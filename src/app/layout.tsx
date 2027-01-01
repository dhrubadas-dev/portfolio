import Header from "@/components/Layout/Header";
import ThemeProvider from "@/components/Providers/ThemeProvider";
import CursorGlow from "@/components/portfolio/CursorGlow";
import ParticleBackground from "@/components/portfolio/ParticleBackground";
import { profile } from "@/data/portfolio";
import { geistMono, notoSansHeading, nunitoSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.bio[0],
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        nunitoSans.variable,
        notoSansHeading.variable,
        geistMono.variable,
      )}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <ParticleBackground />
          <CursorGlow />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-md focus:ring-3 focus:ring-ring/50 focus:outline-none">
            Skip to main content
          </a>
          <Header />
          {children}
          <footer className="relative z-10 border-t border-border/70 bg-background/40 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground sm:flex-row">
              <p>© 2026 {profile.name}. All rights reserved.</p>
              <p>Built with Next.js and Tailwind CSS.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
