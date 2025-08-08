import { useState } from 'react';
import { Image, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DashboardCard } from './DashboardCard';

export const ThumbnailGeneratorCard = () => {
  const [keyword, setKeyword] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const handleGenerate = () => {
    if (keyword.trim()) {
      setShowPreview(true);
    }
  };

  return (
    <DashboardCard
      title="Thumbnail Generator"
      description="Generate eye-catching thumbnails for your videos"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="video-keyword" className="text-sm font-medium">Enter a video keyword</Label>
          <Input
            id="video-keyword"
            placeholder="e.g., Technology review"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="bg-background/50"
          />
        </div>

        {showPreview && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Thumbnail Preview</Label>
            <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg border border-border flex items-center justify-center">
              <div className="text-center">
                <Image className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Generated thumbnail for</p>
                <p className="text-sm font-medium text-foreground">"{keyword}"</p>
              </div>
            </div>
          </div>
        )}

        <Button 
          onClick={handleGenerate}
          className="w-full gradient-primary text-primary-foreground hover:opacity-90"
          disabled={!keyword.trim()}
        >
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Thumbnail
        </Button>
      </div>
    </DashboardCard>
  );
};