import { useState } from 'react';
import { Image, Type, Palette } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DashboardCard } from './DashboardCard';

export const ThumbnailEditingCard = () => {
  const [text, setText] = useState('');
  const [appliedText, setAppliedText] = useState('');

  const handleApply = () => {
    setAppliedText(text);
  };

  return (
    <DashboardCard
      title="Thumbnail Editing"
      description="Add text and effects to your thumbnails"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Thumbnail Preview</Label>
          <div className="w-full h-32 bg-gradient-to-br from-secondary to-muted rounded-lg border border-border flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
            <div className="text-center z-10">
              <Image className="h-8 w-8 text-primary mx-auto mb-2" />
              {appliedText ? (
                <p className="text-lg font-bold text-foreground px-4 py-2 bg-background/80 rounded-lg border">
                  {appliedText}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">Your thumbnail will appear here</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="thumbnail-text" className="text-sm font-medium">Enter text</Label>
          <Input
            id="thumbnail-text"
            placeholder="Add text to your thumbnail"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="bg-background/50"
          />
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={handleApply}
            className="flex-1 gradient-primary text-primary-foreground hover:opacity-90"
            disabled={!text.trim()}
          >
            <Type className="h-4 w-4 mr-2" />
            Apply Text
          </Button>
          <Button variant="outline" size="icon" className="border-border">
            <Palette className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </DashboardCard>
  );
};