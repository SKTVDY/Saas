import Link from "next/link";
import { ArrowRight, CheckCircle2, LayoutDashboard, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Focused task execution",
    description: "Capture work fast, reorder priorities, and keep momentum during the day.",
    icon: CheckCircle2,
  },
  {
    title: "Executive-ready dashboard",
    description: "See throughput, completion rate, and team energy at a glance.",
    icon: LayoutDashboard,
  },
  {
    title: "Graceful offline mode",
    description: "The app works locally first and upgrades to Firebase sync when configured.",
    icon: Zap,
  },
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.16),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#fff7ed_100%)] px-6 py-12 text-slate-950 md:px-10 lg:px-16">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.06),_transparent_55%)]" />
      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl flex-col justify-center gap-12">
        <div className="max-w-3xl space-y-6">
          <p className="inline-flex items-center rounded-full border border-amber-300 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            MomentumOS SaaS
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
            Build calmer teams with a dashboard that keeps work moving.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            This project now ships as a complete productivity SaaS starter with a landing page,
            dashboard, drag-and-drop task board, local persistence, and optional Firebase sync.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/auth">
              <Button variant="secondary">Login / signup</Button>
            </Link>
            <Link href="/dashboard">
              <Button>
                Open dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/task">
              <Button variant="secondary">Jump to tasks</Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card key={feature.title} className="p-6">
                <div className="mb-5 inline-flex rounded-2xl bg-amber-100 p-3 text-amber-700">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-semibold">{feature.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </main>
  );
}
