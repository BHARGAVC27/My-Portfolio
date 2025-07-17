'use client';

import { useEffect, useState } from 'react';
import { getRelatedProjects } from '@/app/projects/[id]/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, AlertTriangle } from 'lucide-react';

type AISuggestionsProps = {
  projectDescription: string;
};

export default function AISuggestions({ projectDescription }: AISuggestionsProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getRelatedProjects(projectDescription);
        if (result.relatedProjects) {
          setSuggestions(result.relatedProjects);
        } else {
          setError('Could not generate suggestions at this time.');
        }
      } catch (e) {
        setError('An error occurred while fetching suggestions.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, [projectDescription]);

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl text-foreground">
          <Lightbulb className="h-6 w-6 text-primary" />
          AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-3">
            <p className="text-muted-foreground">Generating ideas for related projects to explore...</p>
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-5/6" />
          </div>
        )}
        {error && !isLoading && (
            <div className="flex items-center space-x-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                <p>{error}</p>
            </div>
        )}
        {!isLoading && !error && suggestions.length > 0 && (
          <div>
            <p className="mb-4 text-muted-foreground">Based on this project, you might also be interested in exploring these ideas:</p>
            <ul className="list-inside list-disc space-y-2 text-foreground">
              {suggestions.map((suggestion, index) => (
                <li key={index}>{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
