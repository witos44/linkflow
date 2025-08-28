import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Zap, Wand2, TrendingUp, FileText, Sparkles } from 'lucide-react';

const suggestions = [
  {
    title: 'Product Review',
    description: 'Generate comprehensive product review content',
    icon: FileText,
    prompt: 'Create a detailed product review'
  },
  {
    title: 'Comparison Guide',
    description: 'Compare multiple products side by side',
    icon: TrendingUp,
    prompt: 'Write a comparison between products'
  },
  {
    title: 'Buying Guide',
    description: 'Help customers make informed decisions',
    icon: Sparkles,
    prompt: 'Create a comprehensive buying guide'
  }
];

export default function AIAssistant() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-base">
          <Zap className="h-4 w-4 mr-2" />
          AI Assistant
        </CardTitle>
        <CardDescription>
          Generate content with AI to boost your conversions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick Actions */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Quick Actions</label>
          <div className="space-y-2">
            {suggestions.map((suggestion) => {
              const Icon = suggestion.icon;
              return (
                <Button
                  key={suggestion.title}
                  variant="ghost"
                  className="w-full h-auto p-3 justify-start text-left"
                  onClick={() => setPrompt(suggestion.prompt)}
                >
                  <Icon className="h-4 w-4 mr-3 text-blue-600" />
                  <div>
                    <div className="font-medium text-sm">{suggestion.title}</div>
                    <div className="text-xs text-muted-foreground">{suggestion.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Custom Prompt */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Custom Prompt</label>
          <Textarea
            placeholder="Describe what content you want to generate..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
          />
        </div>

        <Button
          onClick={handleGenerate}
          disabled={!prompt.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          {isGenerating ? (
            <>
              <Wand2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4 mr-2" />
              Generate Content
            </>
          )}
        </Button>

        {/* AI Tips */}
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
          <div className="flex items-center mb-2">
            <Sparkles className="h-4 w-4 mr-2 text-blue-600" />
            <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
              Pro Tips
            </span>
          </div>
          <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Be specific about your target audience</li>
            <li>• Mention the product or niche</li>
            <li>• Include desired content length</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}