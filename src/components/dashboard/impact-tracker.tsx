'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Package } from 'lucide-react';

export function ImpactTracker() {
  // In a real app, this data would come from a real-time listener to the 'impact' collection in Firestore.
  const mockImpact = {
    totalCarbonSaved: 1254.7, // in kg
    totalItemsRecycled: 89,
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total Carbon Saved (CO₂)
          </CardTitle>
          <Leaf className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {mockImpact.totalCarbonSaved.toLocaleString()} kg
          </div>
          <p className="text-xs text-muted-foreground">
            equivalent to planting ~20 trees
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Items Recycled
          </CardTitle>
          <Package className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            +{mockImpact.totalItemsRecycled}
          </div>
          <p className="text-xs text-muted-foreground">
            and diverted from landfills
          </p>
        </CardContent>
      </Card>
    </>
  );
}
