'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Map, ListFilter, Recycle } from 'lucide-react';
import { ItemList } from './item-list';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function RecyclerView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-bold">Recycler Dashboard</h3>
        <p className="text-muted-foreground">Find items to collect and process for recycling.</p>
      </div>

      <Tabs defaultValue="available">
        <TabsList className="mb-4">
            <TabsTrigger value="available" className="flex items-center gap-2">
                <ListFilter className="h-4 w-4" /> Available for Collection
            </TabsTrigger>
            <TabsTrigger value="map" className="flex items-center gap-2">
                <Map className="h-4 w-4" /> Global E-Waste Map
            </TabsTrigger>
        </TabsList>

        <TabsContent value="available">
            <ItemList />
        </TabsContent>

        <TabsContent value="map">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5" />
                    Geospatial Tracking
                </CardTitle>
                <CardDescription>Visualize e-waste concentrations in your region.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-md border-2 border-dashed bg-muted/50">
                    <Map className="h-12 w-12 text-muted-foreground mb-2" />
                    <p className="text-muted-foreground font-medium">Interactive Map Integration</p>
                    <p className="text-sm text-muted-foreground">Coming soon: Real-time pickup routing</p>
                </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
      
      <div className="grid gap-4 md:grid-cols-2">
          <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                      <Recycle className="h-5 w-5 text-primary" /> Recycler Guidelines
                  </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                  <p>• Only process items you have physically collected.</p>
                  <p>• Verify the item matches the description before marking as recycled.</p>
                  <p>• Ensure hazardous components are handled according to local laws.</p>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
