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

 const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const handleGenerate = async () => {
  if (!topic.trim()) return;
  setLoading(true);
  setError('');
  try {
    const response = await fetch("/.netlify/functions/generateScript", {
      method: "POST",
      body: JSON.stringify({ topic }),
    });
    const data = await response.json();
    setGeneratedScript(data.script);
  } catch (err) {
    setError('Failed to generate script. Please try again.');
  } finally {
    setLoading(false);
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
          {loading ? 'Generating...' : <><Sparkles className="h-4 w-4 mr-2" /> Generate Script</>}
          
        </Button>
      </div>
    </DashboardCard>
  );
};