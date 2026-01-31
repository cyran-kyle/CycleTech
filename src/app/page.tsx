'use client'; // Need to make this a client component to use the hook

import { MainLayout } from '@/components/dashboard/main-layout';
import { ImpactTracker } from '@/components/dashboard/impact-tracker';
import { AddItemDialog } from '@/components/dashboard/add-item-dialog';
import { AiRecommender } from '@/components/dashboard/ai-recommender';
import { Header } from '@/components/dashboard/header';
import { useAuth } from '@/lib/hooks/use-auth';
import { DonorView } from '@/components/dashboard/donor-view';
import { RecyclerView } from '@/components/dashboard/recycler-view';
import { ArtistView } from '@/components/dashboard/artist-view';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { user } = useAuth();

  const renderActiveView = () => {
    if (!user) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-24" />
          <Skeleton className="h-64" />
        </div>
      );
    }
    switch (user.activeMode) {
      case 'donor':
        return <DonorView />;
      case 'recycler':
        return <RecyclerView />;
      case 'artist':
        return <ArtistView />;
      default:
        return <p>Select a mode to get started.</p>;
    }
  };

  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <Header>
          <div className="flex items-center space-x-2">
            {user?.activeMode === 'donor' && <AddItemDialog />}
            <AiRecommender />
          </div>
        </Header>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ImpactTracker />
        </div>
        <div>{renderActiveView()}</div>
      </div>
    </MainLayout>
  );
}
