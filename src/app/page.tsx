import { MainLayout } from '@/components/dashboard/main-layout';
import { ImpactTracker } from '@/components/dashboard/impact-tracker';
import { ItemList } from '@/components/dashboard/item-list';
import { AddItemDialog } from '@/components/dashboard/add-item-dialog';
import { AiRecommender } from '@/components/dashboard/ai-recommender';
import { Header } from '@/components/dashboard/header';

export default function Home() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <Header>
          <div className="flex items-center space-x-2">
            <AddItemDialog />
            <AiRecommender />
          </div>
        </Header>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ImpactTracker />
        </div>
        <div>
          <ItemList />
        </div>
      </div>
    </MainLayout>
  );
}
