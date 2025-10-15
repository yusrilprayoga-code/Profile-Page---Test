import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function ProfileSkeleton() {
  return (
    <Card className="relative mx-auto mt-2 w-full overflow-hidden border-border/50 shadow-lg animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      {/* Decorative Header Background */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      </div>

      <CardHeader className="relative flex flex-col gap-6 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Skeleton className="size-20 rounded-full border-4 border-background shadow-md sm:size-24" />
          <div className="space-y-3">
            <div className="space-y-2">
              <Skeleton className="h-7 w-56" />
              <Skeleton className="h-5 w-40" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-32 rounded-full" />
            </div>
          </div>
        </div>
        <Skeleton className="h-8 w-16 rounded-lg" />
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Address Section */}
            <div className="rounded-lg border border-border/50 bg-muted/30 p-5">
              <div className="mb-3 flex items-center gap-2">
                <Skeleton className="size-5 rounded" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-5 w-full" />
              <Skeleton className="mt-2 h-5 w-3/4" />
            </div>

            <Separator className="my-5 bg-border/50" />

            {/* Contact Information Grid */}
            <div className="grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border/50 bg-card p-4"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Skeleton className="size-4 rounded" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="rounded-xl border border-border/50 bg-gradient-to-br from-muted/50 to-muted/30 p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <Skeleton className="size-5 rounded" />
              <Skeleton className="h-4 w-24" />
            </div>
            <ul className="space-y-4">
              {Array.from({ length: 4 }, (_, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-background/50 p-3"
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </CardContent>
      <CardFooter className="border-t border-border/50 bg-muted/20 pt-6">
        <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:justify-end">
          <Skeleton className="h-11 w-full sm:w-36" />
          <Skeleton className="h-11 w-full sm:w-32" />
        </div>
      </CardFooter>
    </Card>
  );
}
