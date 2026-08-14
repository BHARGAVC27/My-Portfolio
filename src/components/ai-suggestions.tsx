'use client';

import { Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { suggestRelatedProjects } from '@/ai/flows/suggest-related-projects';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type AISuggestionsProps = {
  projectDescription: string;
};

export default function AISuggestions({ projectDescription }: AISuggestionsProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const result = await suggestRelatedProjects({ projectDescription });
      setSuggestions(result.relatedProjects);
    } catch {
      setError('Could not load suggestions right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <Sparkles className="h-5 w-5 text-primary" />
          Related Projects
        </CardTitle>
        <CardDescription>
          Use AI to surface other projects that would help you understand this one better.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!suggestions && (
          <Button onClick={handleClick} disabled={loading} variant="outline">
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            {loading ? 'Thinking…' : 'Suggest Related Projects'}
          </Button>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {suggestions && suggestions.length > 0 && (
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            {suggestions.map((suggestion, i) => (
              <li key={i}>{suggestion}</li>
            ))}
          </ul>
        )}
        {suggestions && suggestions.length === 0 && (
          <p className="text-sm text-muted-foreground">No related projects found.</p>
        )}
      </CardContent>
    </Card>
  );
}
