import { TrendingUp, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const trendingTopics = [
  { topic: 'AI Technology', progress: 89, change: '+12%' },
  { topic: 'Productivity Tips', progress: 76, change: '+8%' },
  { topic: 'Content Creation', progress: 65, change: '+15%' },
  { topic: 'Tech Reviews', progress: 58, change: '+5%' },
];

export const TrendsSection = () => {
  return (
    <Card className="gradient-card border-border shadow-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2 text-foreground">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span>Trends</span>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-normal">
            REAL-TIME
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {trendingTopics.map((trend, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground font-medium">{trend.topic}</span>
              <span className="text-primary text-xs">{trend.change}</span>
            </div>
            <Progress 
              value={trend.progress} 
              className="h-2 bg-secondary"
            />
          </div>
        ))}
        
        <div className="pt-2 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <BarChart3 className="h-3 w-3" />
            <span>Updated 2 minutes ago</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};