import { useState } from 'react';
import { Image, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { DashboardCard } from './DashboardCard';
import { Textarea } from '@/components/ui/textarea';

export const ThumbnailEditingCard = () => {
  const [keyword, setKeyword] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [topic, setTopic] = useState('');       // ✅ user input
        
  const [descriptiondata, setDescriptionData] = useState(''); // ✅ to hold the AI-generated image
  const [loading, setLoading] = useState(false);  // ✅ to show a spinner/disable button
  const [error, setError] = useState('');         // ✅ to show error messages

  const handleGenerate = async () => {
  if (!topic.trim()) return;
  setLoading(true);
  setError('');
  try {
    const response = await fetch("/.netlify/functions/generateDescription", {
      method: "POST",
      body: JSON.stringify({ topic }),
    });
    const data = await response.json();
    setDescriptionData(data.script);
  } catch (err) {
    setError('Failed to generate script. Please try again.');
  } finally {
    setLoading(false);
  }
};


  return (
    <DashboardCard
      title="Description generator"
      description="Generate SEO friendly Description for your videos"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="topic" className="text-sm font-medium">Enter a video revature keyword</Label>
          <Input
            id="topic"
            placeholder="e.g., Technology review"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="bg-background/50"
          />
        </div>

        {descriptiondata && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Generated Description</Label>
            <Textarea
              value={descriptiondata}
              readOnly
              className="min-h-[120px] bg-background/50 resize-none"
            />
          </div>
        )}


      {/*
      
      imageData && (
  <div className="space-y-2">
    <Label className="text-sm font-medium">Thumbnail Preview</Label>
    <div className="w-full rounded-lg border border-border">
      <img
        src={imageData}
        alt={`Generated thumbnail for ${topic}`}
        className="w-full h-auto rounded-lg"
      />
    </div>
  </div>
)*/}


        {/*showPreview && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Thumbnail Preview</Label>
            <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg border border-border flex items-center justify-center">
              <div className="text-center">
                <Image className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Generated thumbnail for</p>
                <p className="text-sm font-medium text-foreground">"{topic}"</p>
              </div>
            </div>
          </div>
        )*/}

        <Button 
          onClick={handleGenerate}
          className="w-full gradient-primary text-primary-foreground hover:opacity-90"
          disabled={!topic.trim()}
        >
          {loading ? 'Generating...' : <><Sparkles className="h-4 w-4 mr-2" /> Generate Description</>}
        </Button>
      </div>
    </DashboardCard>
  );
};