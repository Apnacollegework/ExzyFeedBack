import { Suspense } from "react";
import { CompleteProfileForm } from "@/components/complete-profile-form";
import { Skeleton } from "@/components/ui/skeleton";

export default function CompleteProfilePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <Suspense fallback={<Skeleton className="h-80 w-full max-w-md" />}>
        <CompleteProfileForm />
      </Suspense>
    </main>
  );
}
