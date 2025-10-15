import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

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

function formatFullName(n: RandomUser["name"]) {
  return [n.title, n.first, n.last].filter(Boolean).join(" ");
}

function initials(n: RandomUser["name"]) {
  return (
    [n.first?.[0], n.last?.[0]].filter(Boolean).join("").toUpperCase() || "US"
  );
}

function formatAddress(u: RandomUser) {
  const { street, city, state, country, postcode } = u.location;
  return `${street.number} ${street.name}, ${city}, ${state}, ${country} ${postcode}`;
}

function formatDate(iso?: string) {
  if (!iso) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(
      new Date(iso)
    );
  } catch {
    return iso;
  }
}

export default function ProfileCard({ user }: { user: RandomUser }) {
  const name = formatFullName(user.name);
  const address = formatAddress(user);
  const tz = user.location.timezone;

  return (
    <Card className="group relative mx-auto mt-2 w-full overflow-hidden border-border/50 shadow-lg transition-all hover:shadow-xl animate-in fade-in-0 slide-in-from-bottom-6 duration-500">
      {/* Decorative Header Background */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent transition-colors duration-300" />

      <CardHeader className="relative flex flex-col gap-6 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative">
            <Avatar className="size-20 border-4 border-background shadow-md ring-2 ring-border/50 transition-transform duration-300 group-hover:scale-105 sm:size-24">
              <AvatarImage
                src={user.picture.large || "/placeholder.svg"}
                alt={`Foto profil ${name}`}
                className="object-cover"
              />
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-accent/20 text-lg font-semibold">
                {initials(user.name)}
              </AvatarFallback>
            </Avatar>
            {/* Online Status Indicator */}
            <div className="absolute bottom-1 right-1 size-4 rounded-full border-2 border-background bg-green-500 shadow-sm" />
          </div>

          <div className="space-y-3">
            <div>
              <CardTitle className="text-pretty text-2xl font-bold tracking-tight">
                {name}
              </CardTitle>
              <CardDescription className="mt-1 text-pretty text-base">
                {user.gender?.[0]?.toUpperCase() + user.gender?.slice(1)} ·{" "}
                {user.location.city}, {user.location.country}
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="rounded-full px-3 py-1 text-xs font-medium"
              >
                <span className="mr-1.5">🎂</span>
                {user.dob.age} Tahun
              </Badge>
              <Badge
                variant="outline"
                className="rounded-full px-3 py-1 text-xs font-medium"
              >
                <span className="mr-1.5">📅</span>
                Bergabung {user.registered.age} tahun lalu
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            className="rounded-lg px-3 py-1.5 font-semibold shadow-sm"
            variant="default"
          >
            {user.nat}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Address Section */}
            <div className="rounded-lg border border-border/50 bg-muted/30 p-5 transition-colors hover:bg-muted/50">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-lg">📍</span>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Alamat Lengkap
                </p>
              </div>
              <p className="text-pretty leading-relaxed">{address}</p>
            </div>

            <Separator className="my-5 bg-border/50" />

            {/* Contact Information Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem label="Email" value={user.email} icon="📧" />
              <InfoItem label="Telepon" value={user.phone} icon="📞" />
              <InfoItem label="Ponsel" value={user.cell} icon="📱" />
              <InfoItem
                label="Tanggal Lahir"
                value={formatDate(user.dob.date)}
                icon="🎂"
              />
              <InfoItem
                label="Bergabung Sejak"
                value={formatDate(user.registered.date)}
                icon="📅"
              />
              <InfoItem
                label="Zona Waktu"
                value={tz ? `${tz.offset} — ${tz.description}` : "-"}
                icon="🌍"
                className="sm:col-span-2"
              />
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="rounded-xl border border-border/50 bg-gradient-to-br from-muted/50 to-muted/30 p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <span className="text-lg">📊</span>
              <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Ringkasan
              </p>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center justify-between rounded-lg bg-background/50 p-3 transition-colors hover:bg-background/80">
                <span className="text-sm font-medium">Jenis Kelamin</span>
                <span className="text-sm font-semibold text-foreground/80">
                  {user.gender?.[0]?.toUpperCase() + user.gender?.slice(1)}
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-background/50 p-3 transition-colors hover:bg-background/80">
                <span className="text-sm font-medium">Kebangsaan</span>
                <span className="text-sm font-semibold text-foreground/80">
                  {user.nat}
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-background/50 p-3 transition-colors hover:bg-background/80">
                <span className="text-sm font-medium">Usia</span>
                <span className="text-sm font-semibold text-foreground/80">
                  {user.dob.age} tahun
                </span>
              </li>
              <li className="flex items-center justify-between rounded-lg bg-background/50 p-3 transition-colors hover:bg-background/80">
                <span className="text-sm font-medium">Lama Terdaftar</span>
                <span className="text-sm font-semibold text-foreground/80">
                  {user.registered.age} tahun
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </CardContent>

      <CardFooter className="border-t border-border/50 bg-muted/20 pt-6">
        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-end">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group/btn shadow-sm"
          >
            <a
              href={`mailto:${user.email}`}
              aria-label={`Kirim email ke ${name}`}
              className="flex items-center gap-2"
            >
              <span className="transition-transform group-hover/btn:scale-110">
                ✉️
              </span>
              <span>Kirim Email</span>
            </a>
          </Button>
          <Button
            asChild
            variant="default"
            size="lg"
            className="group/btn shadow-sm"
          >
            <a
              href={`tel:${user.phone}`}
              aria-label={`Telepon ${name}`}
              className="flex items-center gap-2"
            >
              <span className="transition-transform group-hover/btn:scale-110">
                📞
              </span>
              <span>Hubungi</span>
            </a>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

function InfoItem({
  label,
  value,
  icon,
  className,
}: {
  label: string;
  value: string;
  icon?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group rounded-lg border border-border/50 bg-card p-4 transition-all hover:border-border hover:shadow-sm",
        className
      )}
    >
      <div className="mb-2 flex items-center gap-2">
        {icon && (
          <span className="text-base transition-transform group-hover:scale-110">
            {icon}
          </span>
        )}
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      </div>
      <p className="text-pretty text-sm leading-relaxed text-foreground/90">
        {value}
      </p>
    </div>
  );
}
