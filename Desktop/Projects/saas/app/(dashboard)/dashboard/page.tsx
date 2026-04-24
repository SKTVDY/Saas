"use client";
import { useState } from "react";
import { useTasks } from "@/lib/hooks/useTasks";
import Card from "@/components/ui/Card";
import { ProductivityChart } from "@/components/ProductivityChart";
import { motion } from "framer-motion";
import { CheckCircle2, ListTodo, TrendingUp, Calendar, CloudOff, Cloud } from "lucide-react";

export default function Dashboard() {
  const { tasks, isCloudSyncEnabled } = useTasks();
  const [referenceNow] = useState(() => Date.now());
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const completionRate = total === 0 ? 0 : (completed / total) * 100;
  const pending = total - completed;
  const weeklyCompleted = tasks.filter((task) => {
    const age = referenceNow - task.createdAt;
    return task.completed && age <= 7 * 24 * 60 * 60 * 1000;
  }).length;

  const stats = [
    { title: "Total Tasks", value: total, icon: ListTodo, color: "bg-blue-500" },
    { title: "Completed", value: completed, icon: CheckCircle2, color: "bg-green-500" },
    { title: "Completion Rate", value: `${completionRate.toFixed(0)}%`, icon: TrendingUp, color: "bg-violet-500" },
    { title: "This Week", value: weeklyCompleted, icon: Calendar, color: "bg-orange-500" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-slate-600">Welcome back to your productivity hub.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
          {isCloudSyncEnabled ? <Cloud className="h-4 w-4 text-emerald-600" /> : <CloudOff className="h-4 w-4 text-amber-600" />}
          {isCloudSyncEnabled ? "Realtime sync enabled" : "Sign in to sync tasks"}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.title} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}>
            <Card className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={`rounded-full ${stat.color} p-3 text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_minmax(0,0.8fr)]">
        <Card className="p-6">
          <h2 className="mb-4 text-xl font-semibold">Weekly Productivity Trend</h2>
          <ProductivityChart tasks={tasks} />
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold">Execution Snapshot</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Pending tasks</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">{pending}</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-sm text-amber-700">Delivery rhythm</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {completionRate >= 70
                  ? "Strong progress this week. Keep protecting focus time."
                  : "There is room to tighten prioritization and reduce task sprawl."}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
