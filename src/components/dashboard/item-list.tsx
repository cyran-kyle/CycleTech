'use client';

import { useState } from 'react';
import type { Item, ItemStatus } from '@/lib/types';
import { ItemCard } from './item-card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockItems: Item[] = [
  {
    id: 'item-1',
    ownerId: 'donor-123',
    title: 'MacBook Pro 2015',
    category: 'Laptops',
    condition: 'used',
    weightKg: 2.1,
    status: 'available',
    imageUrl: 'https://picsum.photos/seed/1/600/400',
    carbonSaved: 0,
    location: { latitude: 34.0522, longitude: -118.2437 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: 'item-2',
    ownerId: 'another-user',
    title: 'iPhone X',
    category: 'Phones',
    condition: 'broken',
    weightKg: 0.174,
    status: 'available',
    imageUrl: 'https://picsum.photos/seed/2/600/400',
    carbonSaved: 0,
    location: { latitude: 40.7128, longitude: -74.0060 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: 'item-3',
    ownerId: 'another-user',
    title: 'Dell Latitude E7450',
    category: 'Laptops',
    condition: 'used',
    weightKg: 1.6,
    status: 'pending',
    imageUrl: 'https://picsum.photos/seed/3/600/400',
    carbonSaved: 0,
    location: { latitude: 41.8781, longitude: -87.6298 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1),
  },
  {
    id: 'item-4',
    ownerId: 'recycler-456',
    title: 'Assorted RAM sticks',
    category: 'Parts',
    condition: 'used',
    status: 'recycled',
    imageUrl: 'https://picsum.photos/seed/4/600/400',
    carbonSaved: 1.25,
    weightKg: 0.5,
    location: { latitude: 34.0522, longitude: -118.2437 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
  },
];

export function ItemList() {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [activeTab, setActiveTab] = useState<ItemStatus | 'all'>('all');
  
  const filteredItems = items.filter(
    (item) => activeTab === 'all' || item.status === activeTab
  );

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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
      {filteredItems.length === 0 && (
        <div className="text-center text-muted-foreground py-16 col-span-full">
          <p className='text-lg'>No items found for this category.</p>
          <p className='text-sm'>Try selecting a different tab or adding a new item.</p>
        </div>
      )}
    </Tabs>
  );
}
