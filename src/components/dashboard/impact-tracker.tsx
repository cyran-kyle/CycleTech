'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Package, User, Globe } from 'lucide-react';
import { useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import type { Impact, User as AppUser } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { useAuth } from '@/lib/hooks/use-auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function ImpactTracker() {
  const { firestore } = useFirebase();
  const { user } = useAuth();

  const impactDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'impact', 'global') : null),
    [firestore]
  );
  
  const { data: impactData, isLoading: globalLoading } = useDoc<Impact>(impactDocRef);
  
  const impact = impactData || { totalCarbonSaved: 0, totalItemsRecycled: 0 };
  const userStats = user?.stats || { itemsDonated: 0, itemsRecycled: 0, carbonSaved: 0 };

  if (globalLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
    )
  }

  return (
    <Tabs defaultValue="global" className="w-full">
        <div className="flex items-center justify-between mb-4">
            <TabsList>
                <TabsTrigger value="global" className="flex items-center gap-2">
                    <Globe className="h-4 w-4" /> Global Impact
                </TabsTrigger>
                <TabsTrigger value="personal" className="flex items-center gap-2">
                    <User className="h-4 w-4" /> Your Impact
                </TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="global" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-0">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Total Carbon Saved
                </CardTitle>
                <Leaf className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">
                    {impact.totalCarbonSaved.toLocaleString()} kg CO₂
                </div>
                <p className="text-xs text-muted-foreground">
                    ~{Math.round(impact.totalCarbonSaved / 62.7).toLocaleString()} trees equivalent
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
                    {impact.totalItemsRecycled.toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">
                    diverted from landfills worldwide
                </p>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="personal" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-0">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Your Carbon Savings
                </CardTitle>
                <Leaf className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">
                    {userStats.carbonSaved.toLocaleString()} kg CO₂
                </div>
                <p className="text-xs text-muted-foreground">
                    your contribution to the planet
                </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    Role Activity
                </CardTitle>
                <Package className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">
                    {userStats.itemsDonated + userStats.itemsRecycled}
                </div>
                <p className="text-xs text-muted-foreground">
                    Items {user?.activeMode === 'donor' ? 'donated' : user?.activeMode === 'recycler' ? 'recycled' : 'supported'}
                </p>
                </CardContent>
            </Card>
        </TabsContent>
    </Tabs>
  );
}
