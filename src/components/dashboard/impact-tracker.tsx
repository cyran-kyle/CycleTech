'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Package } from 'lucide-react';
import { useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import type { Impact } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

export function ImpactTracker() {
  const { firestore } = useFirebase();

  const impactDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'impact', 'global') : null),
    [firestore]
  );
  
  const { data: impactData, isLoading } = useDoc<Impact>(impactDocRef);
  
  const impact = impactData || { totalCarbonSaved: 0, totalItemsRecycled: 0 };

  if (isLoading) {
    return (
      <>
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </>
    )
  }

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
            {impact.totalCarbonSaved.toLocaleString()} kg
          </div>
          <p className="text-xs text-muted-foreground">
            equivalent to planting ~{Math.round(impact.totalCarbonSaved / 62.7).toLocaleString()} trees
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
            +{impact.totalItemsRecycled}
          </div>
          <p className="text-xs text-muted-foreground">
            and diverted from landfills
          </p>
        </CardContent>
      </Card>
    </>
  );
}
