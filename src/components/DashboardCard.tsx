import { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface DashboardCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export const DashboardCard = ({ title, description, children, className }: DashboardCardProps) => {
  return (
    <Card className={cn(
      "gradient-card border-border shadow-card hover:shadow-glow transition-smooth",
      className
    )}>
      <CardHeader className="pb-4">
        <CardTitle className="text-foreground">{title}</CardTitle>
        {description && (
          <CardDescription className="text-muted-foreground">
            {description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
};