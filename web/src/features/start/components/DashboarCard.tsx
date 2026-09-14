import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "../../../components/card";

  interface DashboardCardProps {
    title: string;
    value: number;
    subtitle: string;
  }

  export function DashboardCard({
    title,
    value,
    subtitle,
  }: DashboardCardProps) {
    return (
      <Card className="w-full border-neutral-200 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-[0.5rem]  font-bold text-muted-foreground">
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="text-xl font-bold tracking-tight">
            {value}
          </div>

          <p className="mt-1 text-[0.6rem] text-muted-foreground">
            {subtitle}
          </p>
        </CardContent>
      </Card>
    );
  }