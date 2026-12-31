import Header from "@/components/Layout/Header";
import ThemeProvider from "@/components/Providers/ThemeProvider";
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
  description: profile.bio,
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
          <Header />
          {children}
          <footer className="border-t">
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
