'use client';
import { useState } from 'react';
import { generateRecommendations, RecommendationsOutput } from '@/ai/flows/personalized-recommendations';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { allSongs } from '@/lib/data';
import { Loader2, Music } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function RecommendationsForm() {
  const [history, setHistory] = useState(allSongs.slice(0, 5).map(s => s.title).join(', '));
  const [recommendations, setRecommendations] = useState<RecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const result = await generateRecommendations({ listeningHistory: history, numberOfRecommendations: 5 });
      setRecommendations(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">AI Song Recommender</CardTitle>
            <CardDescription>Enter your listening history, and our AI will suggest new tracks for you.</CardDescription> shadowed
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Label htmlFor="history">Listening History (comma-separated)</Label>
              <Textarea
                id="history"
                placeholder="e.g., Cosmic Drift, Neon Pulse, City Lights"
                value={history}
                onChange={(e) => setHistory(e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Recommendations
            </Button>
          </CardFooter>
        </Card>
      </form>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations && recommendations.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {recommendations.recommendations.map((song, index) => (
                <li key={index} className="flex items-center gap-4 p-2 rounded-md hover:bg-accent/20">
                  <Music className="h-5 w-5 text-muted-foreground" />
                  <span>{song}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
