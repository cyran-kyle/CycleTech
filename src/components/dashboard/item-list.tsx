'use client';

import type { Item } from '@/lib/types';
import { ItemCard } from './item-card';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, where } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { useSearchParams } from 'next/navigation';

export function ItemList() {
  const { firestore } = useFirebase();
  const searchParams = useSearchParams();

  const category = searchParams.get('category');
  const status = searchParams.get('status');
  const market = searchParams.get('market');

  const itemsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      
      let q = query(collection(firestore, 'items'), orderBy('createdAt', 'desc'));
      
      if (category) {
        q = query(q, where('category', '==', category));
      }
      if (status) {
        q = query(q, where('status', '==', status));
      }
      if (market === 'true') {
        q = query(q, where('biddingEnabled', '==', true));
        // Note: Firestore doesn't support OR queries on different fields in this way.
        // For a full implementation, you'd need to run two queries and merge.
        // This is simplified to just show items with bidding enabled.
      }

      return q;
    },
    [firestore, category, status, market]
  );
  
  const { data: items, isLoading } = useCollection<Item>(itemsQuery);

  const getTitle = () => {
    if (category) return `${category}`;
    if (status) return `${status.charAt(0).toUpperCase() + status.slice(1)} Items`;
    if (pathname.includes('/marketplace')) return 'Marketplace';
    return 'E-Waste Marketplace';
  }
  
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';


  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h3 className="text-xl font-semibold">{getTitle()}</h3>
      </div>

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-96" />)}
        </div>
      )}

      {!isLoading && items && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
            <ItemCard key={item.id} item={item} />
            ))}
        </div>
      )}

      {!isLoading && (!items || items.length === 0) && (
        <div className="text-center text-muted-foreground py-16 col-span-full">
          <p className='text-lg'>No items found.</p>
          <p className='text-sm'>Try adjusting your filters or adding a new item.</p>
        </div>
      )}
    </div>
  );
}

    