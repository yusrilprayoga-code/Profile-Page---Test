import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import ReactQueryProvider from "@/components/react-query-provider";
import { ThemeProvider } from "../components/theme-provider";
import { Suspense } from "react";
import { Inter, Poppins } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Profile App Random User",
  description: "Created with v0",
  generator: "v0.app",
};

function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="relative size-16">
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/20"></div>
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-primary/30 border-t-primary"></div>
        </div>
        <p className="animate-pulse text-sm text-muted-foreground">Memuat...</p>
      </div>
    </div>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={<LoadingFallback />}>
            <ReactQueryProvider>{children}</ReactQueryProvider>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
