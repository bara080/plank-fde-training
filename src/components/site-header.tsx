import Link from "next/link";

import { Container } from "@/components/container";

export function SiteHeader() {
  return (
    <header className="border-b">
      <Container className="flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold">
          WorkBot
        </Link>
        <nav>
          <Link
            href="/settings"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Settings
          </Link>
        </nav>
      </Container>
    </header>
  );
}
