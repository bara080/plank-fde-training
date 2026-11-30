import type { Metadata } from "next";

import { Container } from "@/components/container";
import { StatusCard } from "@/components/status-card";
import { commit, env } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <Container className="py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <div className="mt-8">
        <StatusCard
          title="Deployment"
          badge={env}
          description="The environment this instance runs in and the commit it serves."
          items={[{ label: "Commit", value: commit }]}
        />
      </div>
    </Container>
  );
}
