'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Wand2 } from 'lucide-react';
import type { ItemCategory } from '@/lib/types';
import { aiRecommendationTool } from '@/ai/flows/ai-recommendation-tool';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';

type Condition = 'new' | 'used' | 'broken';

export function AiRecommender() {
    const [open, setOpen] = useState(false);
    const [category, setCategory] = useState<ItemCategory>();
    const [condition, setCondition] = useState<Condition>();
    const [recommendation, setRecommendation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleGetRecommendation = async () => {
        if (!category || !condition) {
            toast({
                title: 'Missing Information',
                description: 'Please select both a category and a condition.',
                variant: 'destructive'
            });
            return;
        }

        setIsLoading(true);
        setRecommendation('');

        try {
            const result = await aiRecommendationTool({ category, condition });
            setRecommendation(result.recommendation);
        } catch (error) {
            console.error(error);
            toast({
                title: 'AI Error',
                description: 'Could not get a recommendation. Please try again.',
                variant: 'destructive'
            });
        } finally {
            setIsLoading(false);
        }
    };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          AI Ideas
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" /> AI Recommendation Tool</DialogTitle>
          <DialogDescription>
            Get ideas for recycling or artistic use for your e-waste.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-1 items-center gap-2">
            <Label htmlFor="category">Category</Label>
            <Select onValueChange={(v) => setCategory(v as ItemCategory)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Laptops">Laptops</SelectItem>
                <SelectItem value="Phones">Phones</SelectItem>
                <SelectItem value="Parts">Parts</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-1 items-center gap-2">
            <Label htmlFor="condition">Condition</Label>
            <Select onValueChange={(v) => setCondition(v as Condition)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
                <SelectItem value="broken">Broken</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {isLoading && (
            <div className="space-y-2 mt-4">
                <p className="font-semibold text-sm">Generating ideas...</p>
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {recommendation && !isLoading && (
            <div className="mt-4 rounded-md border bg-background p-4 text-sm">
                <p className="font-semibold mb-2">Recommendation:</p>
                <p className="text-muted-foreground">{recommendation}</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleGetRecommendation} disabled={isLoading} className="w-full">
            {isLoading ? "Generating..." : "Get Recommendation"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
