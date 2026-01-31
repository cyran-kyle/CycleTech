'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GalleryVertical, Lightbulb } from 'lucide-react';

export function ArtistView() {
  return (
    <div className="grid gap-4">
      <h3 className="text-xl font-semibold">Artist Dashboard</h3>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GalleryVertical className="h-5 w-5" />
            Component Gallery
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 w-full items-center justify-center rounded-md bg-muted">
            <p className="text-muted-foreground">[Gallery Placeholder]</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Inspiration Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 w-full items-center justify-center rounded-md bg-muted">
            <p className="text-muted-foreground">
              [Inspiration Feed Placeholder]
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
