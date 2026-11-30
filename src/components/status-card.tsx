import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type StatusItem = {
  label: string;
  value: string;
};

type StatusCardProps = {
  title: string;
  description?: string;
  items: StatusItem[];
};

export function StatusCard({ title, description, items }: StatusCardProps) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>
          <h1>{title}</h1>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <dl className="divide-y">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-3"
            >
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd>
                <Badge variant="secondary" className="font-mono">
                  {item.value}
                </Badge>
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
