import type { Metadata } from "next";

import { StatusCard } from "@/components/status-card";
import { commit, env } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  const items = [
    { label: "Environment", value: env },
    { label: "Commit", value: commit },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <StatusCard
        title="Settings"
        description="The deployment this page is served from."
        items={items}
      />
    </main>
  );
}
