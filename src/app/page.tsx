import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { FeatureCard } from "@/components/feature-card";
import { LinkButton } from "@/components/ui/button";

const teams = [
  {
    title: "Operations",
    description:
      "Answers policy questions and files requests from any channel.",
  },
  {
    title: "Finance",
    description:
      "Explains invoices and expense rules, and tracks what needs approval.",
  },
  {
    title: "Support",
    description:
      "Drafts replies from the knowledge base, with sources, for a person to send.",
  },
];

export default function Home() {
  return (
    <Container className="py-24">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-balance wrap-break-word sm:text-5xl">
          An assistant for the teams that keep a company running
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          WorkBot answers questions, files requests and runs workflows for
          operations, finance and support teams, and for the customers they
          serve.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/settings">
            Open settings
            <ArrowRight />
          </LinkButton>
          <LinkButton href="/api/health" variant="outline">
            Health check
          </LinkButton>
        </div>
      </section>

      <section className="mt-20 grid gap-4 sm:grid-cols-3">
        {teams.map((team) => (
          <FeatureCard key={team.title} {...team} />
        ))}
      </section>
    </Container>
  );
}
