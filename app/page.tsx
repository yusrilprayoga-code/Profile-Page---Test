import { Separator } from "@/components/ui/separator";
import ProfileClient from "@/components/profile-client";
import { ModeToggle } from "@/components/theme-toggle";

export default function Page() {
  return (
    <div className="relative min-h-screen bg-background transition-colors duration-300">
      {/* Grid Pattern Background - More Visible */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.25]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(37 99 235 / 0.15) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(37 99 235 / 0.15) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Decorative Background Elements */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl transition-all duration-700" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl transition-all duration-700" />
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl transition-all duration-700" />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
        {/* Header Section with Dark Mode Toggle */}
        <div className="mb-8 space-y-6">
          <div className="space-y-3">
            {/* Dark Mode Toggle - Now in header area */}
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-pretty text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Profil Pengguna
              </h1>
              <div className="flex-shrink-0">
                <ModeToggle />
              </div>
            </div>
            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
              Temukan informasi detail pengguna dengan data acak dari Random
              User API. Antarmuka yang bersih dan modern untuk pengalaman
              pengguna terbaik.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-border/50" />

        <ProfileClient />
      </main>
    </div>
  );
}
