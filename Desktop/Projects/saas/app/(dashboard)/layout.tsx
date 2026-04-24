"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { useFirebase } from "@/context/firebase";

export default function ProtectedDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { isLoggedIn, loading } = useFirebase();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.replace("/auth");
    }
  }, [isLoggedIn, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,_#fff7ed_0%,_#f8fafc_100%)] text-slate-700">
        <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm shadow-sm">
          <LoaderCircle className="h-4 w-4 animate-spin" />
          Checking your session...
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#fff7ed_0%,_#f8fafc_100%)] p-4 text-slate-950 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-4 xl:grid-cols-[18rem_minmax(0,1fr)]">
        <Sidebar />
        <main className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.45)] backdrop-blur md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
