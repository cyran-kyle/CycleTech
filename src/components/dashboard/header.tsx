'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';

interface HeaderProps {
  children?: React.ReactNode;
}

export function Header({ children }: HeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome to CycleTech Global. Let's make a difference!
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
