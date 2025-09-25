import { Sparkles, FileText, Image, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const quickActions = [
  { 
    icon: FileText, 
    label: 'Script Generator', 
    description: 'Generate video content',
    gradient: 'from-blue-500/20 to-purple-500/20'
  },
  { 
    icon: Image, 
    label: 'Title Generator', 
    description: 'Create eye-catching titles',
    gradient: 'from-green-500/20 to-blue-500/20'
  },
  { 
    icon: Hash, 
    label: 'Hashtag Generator', 
    description: 'Boost discoverability',
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
  { 
    icon: Hash, 
    label: 'Description Generator', 
    description: 'Create SEO friendly Description',
    gradient: 'from-purple-500/20 to-pink-500/20'
  },
];

export const WelcomeSection = () => {
  return (
    <Card className="gradient-card border-border shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-2xl">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-foreground">AI Content Creator</span>
        </CardTitle>
        <CardDescription className="text-muted-foreground text-base">
          Generate YouTube content with the power of AI
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start h-auto p-4 hover:bg-secondary/50 transition-smooth"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.gradient} flex items-center justify-center mr-3`}>
                <Icon className="h-5 w-5 text-foreground" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">{action.label}</div>
                <div className="text-sm text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
};