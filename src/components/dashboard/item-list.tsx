'use client';

import { useState } from 'react';
import type { Item, ItemStatus } from '@/lib/types';
import { ItemCard } from './item-card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

export function ItemList() {
  const [activeTab, setActiveTab] = useState<ItemStatus | 'all'>('all');
  const { firestore } = useFirebase();

  const itemsQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'items'), orderBy('createdAt', 'desc')) : null),
    [firestore]
  );
  const { data: items, isLoading } = useCollection<Item>(itemsQuery);
  
  const filteredItems = items?.filter(
    (item) => activeTab === 'all' || item.status === activeTab
  ) || [];

  return (
    <Tabs defaultValue="all" onValueChange={(value) => setActiveTab(value as ItemStatus | 'all')}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h3 className="text-xl font-semibold">E-Waste Marketplace</h3>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="recycled">Recycled</TabsTrigger>
        </TabsList>
      </div>

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-96" />)}
        </div>
      )}

      {!isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
            ))}
        </div>
      )}

      {!isLoading && filteredItems.length === 0 && (
        <div className="text-center text-muted-foreground py-16 col-span-full">
          <p className='text-lg'>No items found for this category.</p>
          <p className='text-sm'>Try selecting a different tab or adding a new item.</p>
        </div>
      )}
    </Tabs>
  );
}
