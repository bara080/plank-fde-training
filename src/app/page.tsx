import Link from "next/link";

import { LinkButton } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="text-lg font-semibold">WorkBot</span>
        <Link
          href="/settings"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Settings
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
        <h1 className="text-4xl font-semibold tracking-tight">WorkBot</h1>
        <p className="text-lg text-muted-foreground">
          WorkBot is an enterprise workflow platform. It takes the repetitive
          work a team does by hand and turns it into workflows that agents run,
          with people approving the steps that matter.
        </p>
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/settings">Settings</LinkButton>
          <LinkButton href="/api/health" variant="outline">
            Health check
          </LinkButton>
        </div>
      </main>
    </div>
  );
}
