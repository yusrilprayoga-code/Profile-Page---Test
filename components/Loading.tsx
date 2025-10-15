import ProfileSkeleton from "@/components/profile-skeleton";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 md:py-10">
      <div className="mb-6">
        <div className="h-5 w-40 rounded bg-muted" />
      </div>
      <ProfileSkeleton />
    </main>
  );
}
