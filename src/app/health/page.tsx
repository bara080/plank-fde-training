import type { Metadata } from "next";

import { Container } from "@/components/container";
import { StatusCard } from "@/components/status-card";
import { commit, env } from "@/lib/config";

export const metadata: Metadata = {
  title: "Health",
};

export default function HealthPage() {
  return (
    <Container className="py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Health</h1>
      <div className="mt-8">
        <StatusCard
          title="Status"
          badge="ok"
          description="What this deployment is serving."
          items={[
            { label: "Environment", value: env },
            { label: "Commit", value: commit },
          ]}
        />
      </div>
    </Container>
  );
}
