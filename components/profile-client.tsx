"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import ProfileCard from "@/components/profile-card";
import ProfileSkeleton from "@/components/profile-skeleton";

type RandomUser = {
  name: { title: string; first: string; last: string };
  email: string;
  phone: string;
  cell: string;
  gender: string;
  nat: string;
  picture: { large: string; medium: string; thumbnail: string };
  dob: { date: string; age: number };
  registered: { date: string; age: number };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string | number;
    timezone?: { offset: string; description: string };
  };
};

async function fetchRandomUser(): Promise<RandomUser> {
  const res = await fetch(
    "https://randomuser.me/api/?inc=name,location,email,phone,cell,picture,dob,gender,nat,registered&noinfo=1",
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Gagal mengambil data pengguna");
  const data = await res.json();
  return data.results?.[0];
}

export default function ProfileClient() {
  const { data, error, status, isFetching, refetch } = useQuery({
    queryKey: ["random-user", "profile"],
    queryFn: fetchRandomUser,
  });

  return (
    <section className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
      {/* Action Bar */}
      <div className="flex items-center justify-between rounded-lg border border-border/50 bg-card/50 p-4 shadow-sm backdrop-blur-sm transition-colors duration-300">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
            <span className="text-lg">👤</span>
          </div>
          <div>
            <p className="text-sm font-semibold">Data Pengguna Acak</p>
            <p className="text-xs text-muted-foreground">
              Klik muat ulang untuk data baru
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="default"
          onClick={() => refetch()}
          disabled={isFetching}
          aria-label="Muat ulang profil"
          className="group shadow-sm transition-all hover:shadow-md"
        >
          {isFetching ? (
            <span className="inline-flex items-center gap-2">
              <Spinner className="size-4" />
              <span>Memuat...</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <span className="transition-transform group-hover:rotate-180">
                🔄
              </span>
              <span>Muat Ulang</span>
            </span>
          )}
        </Button>
      </div>

      <Separator className="bg-border/50" />

      {/* Content States */}
      {status === "pending" && <ProfileSkeleton />}

      {status === "error" && (
        <Alert
          variant="destructive"
          role="alert"
          aria-live="assertive"
          className="border-2 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <AlertTitle className="text-lg font-bold">
                Terjadi Kesalahan
              </AlertTitle>
              <AlertDescription className="mt-2">
                {(error as Error)?.message || "Gagal memuat data pengguna."}
                <div className="mt-4">
                  <Button
                    size="default"
                    onClick={() => refetch()}
                    className="shadow-sm"
                  >
                    <span className="mr-2">🔄</span>
                    Coba Lagi
                  </Button>
                </div>
              </AlertDescription>
            </div>
          </div>
        </Alert>
      )}

      {status === "success" && data && <ProfileCard user={data} />}
    </section>
  );
}
