import { useState } from 'react';
import { Hash, Sparkles, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DashboardCard } from './DashboardCard';

export const HashtagGeneratorCard = () => {
  const [keyword, setKeyword] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);

  const generateHashtags = () => {
    if (keyword.trim()) {
      const baseKeyword = keyword.toLowerCase().replace(/\s+/g, '');
      const generated = [
        `#${baseKeyword}`,
        `#${baseKeyword}content`,
        `#${baseKeyword}tips`,
        `#viral${baseKeyword}`,
        '#contentcreator',
        '#youtube',
        '#trending',
        '#viral'
      ];
      setHashtags(generated);
    }
  };

  const removeHashtag = (tagToRemove: string) => {
    setHashtags(hashtags.filter(tag => tag !== tagToRemove));
  };

  return (
    <DashboardCard
      title="Hashtag Generator"
      description="Generate relevant hashtags for better discoverability"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hashtag-keyword" className="text-sm font-medium">Enter a topic or keyword</Label>
          <Input
            id="hashtag-keyword"
            placeholder="e.g., AI technology"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="bg-background/50"
          />
        </div>

        {hashtags.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Generated hashtags</Label>
            <div className="flex flex-wrap gap-2">
              {hashtags.map((hashtag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-smooth"
                >
                  {hashtag}
                  <button
                    onClick={() => removeHashtag(hashtag)}
                    className="ml-2 hover:text-destructive transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Button 
          onClick={generateHashtags}
          className="w-full gradient-primary text-primary-foreground hover:opacity-90"
          disabled={!keyword.trim()}
        >
          <Hash className="h-4 w-4 mr-2" />
          Generate Hashtags
        </Button>
      </div>
    </DashboardCard>
  );
};