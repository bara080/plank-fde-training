import { Container } from "@/components/container";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-8">
        <LinkButton href="/">Back to WorkBot</LinkButton>
      </div>
    </Container>
  );
}
