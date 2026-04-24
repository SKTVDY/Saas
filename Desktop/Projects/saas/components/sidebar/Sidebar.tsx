"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, CheckSquare, LogOut, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { useFirebase } from "@/context/firebase";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/task", label: "Tasks", icon: CheckSquare },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logoutUser } = useFirebase();

  const handleLogout = async () => {
    await logoutUser();
    router.replace("/auth");
  };

  return (
    <aside className="flex h-full w-full flex-col justify-between rounded-[2rem] border border-white/60 bg-white/75 p-5 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.45)] backdrop-blur xl:w-72">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-900">
            <Sparkles className="h-3.5 w-3.5" />
            MomentumOS
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Productivity SaaS</h2>
            <p className="mt-2 text-sm text-slate-600">
              Plan, finish, and track your team&apos;s work from one focused workspace.
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-950 text-white shadow-lg shadow-slate-950/20"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
        <div className="rounded-2xl bg-white px-4 py-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Signed in as</p>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            {user?.displayName || "Momentum user"}
          </p>
          <p className="mt-1 text-xs text-slate-500">{user?.email || "No email available"}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">Appearance</p>
            <p className="text-xs text-slate-500">Switch the interface theme</p>
          </div>
          <ThemeToggle />
        </div>
        <Button
          variant="ghost"
          className="w-full justify-center border border-slate-200 bg-white"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
