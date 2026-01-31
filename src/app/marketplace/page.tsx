'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Gavel } from 'lucide-react';
import { MainLayout } from '@/components/dashboard/main-layout';
import { Header } from '@/components/dashboard/header';
import { AuthGate } from '@/components/auth/auth-gate';

export default function MarketplacePage() {
  return (
    <AuthGate>
        <MainLayout>
            <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                <Header />
                 <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Marketplace</h2>
                </div>
                <div className="grid gap-8 pt-4">
                    <Card>
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="h-6 w-6" />
                            Item Chat
                        </CardTitle>
                        </CardHeader>
                        <CardContent>
                        <div className="flex h-40 w-full items-center justify-center rounded-md border border-dashed bg-muted">
                            <p className="text-muted-foreground">
                            Chat functionality for each item is coming soon!
                            </p>
                        </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Gavel className="h-6 w-6" />
                            Bidding & Swapping
                        </CardTitle>
                        </CardHeader>
                        <CardContent>
                        <div className="flex h-40 w-full items-center justify-center rounded-md border border-dashed bg-muted">
                            <p className="text-muted-foreground">
                            A full bidding and swapping system is under construction.
                            </p>
                        </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </MainLayout>
    </AuthGate>
  );
}
