'use client';

import type { Item } from '@/lib/types';
import { ItemCard } from './item-card';
import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, where } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { usePathname, useSearchParams } from 'next/navigation';

export function ItemList() {
  const { firestore } = useFirebase();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const category = searchParams.get('category');
  const status = searchParams.get('status');
  let market = searchParams.get('market');

  if (pathname === '/marketplace') {
    market = 'true';
  }

  const itemsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      
      const q = collection(firestore, 'items');
      const hasFilter = category || status || market;

      if (hasFilter) {
          const filters = [];
          if (category) {
            filters.push(where('category', '==', category));
          }
          if (status) {
            filters.push(where('status', '==', status));
          }
          if (market === 'true') {
            // NOTE: This simplified query only finds items with bidding enabled.
            // A production implementation for "bidding OR swapping" would require
            // two separate queries and merging the results on the client.
            filters.push(where('biddingEnabled', '==', true));
          }
          // When filtering, we cannot order by a different field without a composite index.
          return query(q, ...filters);
      }
      
      // Default query, ordered by creation date.
      return query(collection(firestore, 'items'), orderBy('createdAt', 'desc'));
    },
    [firestore, category, status, market, pathname]
  );
  
  const { data: items, isLoading } = useCollection<Item>(itemsQuery);

  const getTitle = () => {
    if (category) return `${category}`;
    if (status) return `${status.charAt(0).toUpperCase() + status.slice(1)} Items`;
    if (pathname.includes('/marketplace')) return 'Marketplace';
    return 'All E-Waste Items';
  }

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
