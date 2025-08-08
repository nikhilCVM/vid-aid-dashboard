import { useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { DashboardCard } from './DashboardCard';

export const ScriptGeneratorCard = () => {
  const [topic, setTopic] = useState('');
  const [generatedScript, setGeneratedScript] = useState('');

  const handleGenerate = () => {
    if (topic.trim()) {
      setGeneratedScript(`Welcome to our video about ${topic}! In today's content, we'll explore the fascinating world of ${topic} and discover why it's becoming increasingly important in our daily lives.

Let's start by understanding the basics of ${topic}. This topic has gained significant attention recently because of its impact on various industries and communities.

Throughout this video, we'll cover:
- Key concepts and fundamentals
- Real-world applications and examples
- Tips and best practices
- Future trends and predictions

Don't forget to like this video if you found it helpful, subscribe for more content like this, and hit the notification bell to stay updated with our latest uploads!`);
    }
  };

  return (
    <DashboardCard
      title="Script Generator"
      description="Enter a topic to generate engaging video content"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="topic" className="text-sm font-medium">Enter a topic</Label>
          <Input
            id="topic"
            placeholder="e.g., AI in content creation"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="bg-background/50"
          />
        </div>

        {generatedScript && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Generated script</Label>
            <Textarea
              value={generatedScript}
              readOnly
              className="min-h-[120px] bg-background/50 resize-none"
            />
          </div>
        )}

        <Button 
          onClick={handleGenerate}
          className="w-full gradient-primary text-primary-foreground hover:opacity-90"
          disabled={!topic.trim()}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Script
        </Button>
      </div>
    </DashboardCard>
  );
};