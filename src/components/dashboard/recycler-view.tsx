'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Map } from 'lucide-react';

export function RecyclerView() {
  return (
    <div className="grid gap-4">
      <h3 className="text-xl font-semibold">Recycler Dashboard</h3>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="h-5 w-5" />
            Global E-Waste Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 w-full items-center justify-center rounded-md bg-muted">
            <p className="text-muted-foreground">[Map Component Placeholder]</p>
          </div>
        </CardContent>
      </Card>
      <p className="text-muted-foreground">Pickups tab would go here.</p>
    </div>
  );
}
