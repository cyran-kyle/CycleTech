'use client';

import { MainLayout } from '@/components/dashboard/main-layout';
import { AuthGate } from '@/components/auth/auth-gate';
import { ItemList } from '@/components/dashboard/item-list';
import { useSearchParams } from 'next/navigation';

export default function MarketplacePage() {
    const searchParams = useSearchParams();
    const readOnlyParams = new URLSearchParams(searchParams.toString());
    readOnlyParams.set('market', 'true');
    
  return (
    <AuthGate>
        <MainLayout>
            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Marketplace</h2>
                </div>
                <p className="text-muted-foreground">
                    Browse items available for bidding and swapping.
                </p>
                <div className="pt-4">
                    <ItemList />
                </div>
            </div>
        </MainLayout>
    </AuthGate>
  );
}

    