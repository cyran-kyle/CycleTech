'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GalleryVertical, Lightbulb, Sparkles, Palette } from 'lucide-react';
import { ItemList } from './item-list';
import { useSearchParams, useRouter } from 'next/navigation';

export function ArtistView() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-bold">Artist Creative Hub</h3>
        <p className="text-muted-foreground">Source components for your projects and get inspired.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card 
            className="md:col-span-2 cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => router.push('/?category=Parts')}
        >
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Source Components
            </CardTitle>
            <CardDescription>Browse parts and broken devices for artistic reuse.</CardDescription>
          </CardHeader>
          <CardContent>
             <ItemList />
          </CardContent>
        </Card>

        <div className="space-y-6">
            <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    Project Inspiration
                </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-md bg-background p-3 border text-sm">
                        <p className="font-semibold mb-1">Circuit Board Cityscapes</p>
                        <p className="text-xs text-muted-foreground">Use old motherboards to create architectural relief art.</p>
                    </div>
                    <div className="rounded-md bg-background p-3 border text-sm">
                        <p className="font-semibold mb-1">Keycap Mosaics</p>
                        <p className="text-xs text-muted-foreground">Repurpose keys from broken keyboards into portraits.</p>
                    </div>
                    <div className="rounded-md bg-background p-3 border text-sm">
                        <p className="font-semibold mb-1">LCD Screen Lightboxes</p>
                        <p className="text-xs text-muted-foreground">Extract panels to build custom RGB ambient lighting.</p>
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Artist Assistant
                </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                        Unsure what to make with that old monitor? Our AI can suggest specific creative techniques.
                    </p>
                    <p className="text-xs italic text-muted-foreground">
                        Tip: Look for "Broken" condition items for the best deals.
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
