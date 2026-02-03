'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/lib/hooks/use-auth';
import { cn } from '@/lib/utils';

interface HeaderProps {
  children?: React.ReactNode;
}

const modeInfo: Record<string, { title: string; subtitle: string }> = {
    donor: {
        title: 'Donation Center',
        subtitle: 'List your old devices to give them a new life.'
    },
    recycler: {
        title: 'Recycling Ops',
        subtitle: 'Manage collections and verify carbon impact.'
    },
    artist: {
        title: 'Creative Studio',
        subtitle: 'Find unique components for your upcycling projects.'
    }
}

export function Header({ children }: HeaderProps) {
  const { user } = useAuth();
  const info = user ? modeInfo[user.activeMode] : { title: 'Dashboard', subtitle: "Welcome back to CycleTech Global." };

  return (
    <div className="flex items-center justify-between bg-card p-4 rounded-xl border shadow-sm">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{info.title}</h2>
          <p className="text-sm text-muted-foreground italic">
            {info.subtitle}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {children}
      </div>
    </div>
  );
}
