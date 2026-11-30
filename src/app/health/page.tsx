import type { Metadata } from "next";

import { StatusCard } from "@/components/status-card";
import { commit, env } from "@/lib/config";

export const metadata: Metadata = {
  title: "Health",
};

export default function HealthPage() {
  const items = [
    { label: "Status", value: "ok" },
    { label: "Environment", value: env },
    { label: "Commit", value: commit },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <StatusCard
        title="Health"
        description="What this deployment is serving."
        items={items}
      />
    </main>
  );
}
