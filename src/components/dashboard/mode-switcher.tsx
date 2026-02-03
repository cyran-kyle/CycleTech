'use client';

import { useAuth } from '@/lib/hooks/use-auth';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select';
import type { UserRole } from '@/lib/types';
import { Recycle, Brush, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

const roleIcons: Record<UserRole, React.ReactNode> = {
  donor: <Gift className="h-4 w-4" />,
  recycler: <Recycle className="h-4 w-4" />,
  artist: <Brush className="h-4 w-4" />,
};

const roleNames: Record<UserRole, string> = {
  donor: 'Donor',
  recycler: 'Recycler',
  artist: 'Artist',
};

const roleColors: Record<UserRole, string> = {
  donor: 'text-green-600 dark:text-green-400',
  recycler: 'text-blue-600 dark:text-blue-400',
  artist: 'text-purple-600 dark:text-purple-400',
};

const roleBgs: Record<UserRole, string> = {
    donor: 'bg-green-100 dark:bg-green-900/30',
    recycler: 'bg-blue-100 dark:bg-blue-900/30',
    artist: 'bg-purple-100 dark:bg-purple-900/30',
};

export function ModeSwitcher() {
  const { user, switchMode } = useAuth();

  if (!user || !user.availableRoles || user.availableRoles.length < 2) {
    return null;
  }

  return (
    <div className="p-2">
      <Select
        value={user.activeMode}
        onValueChange={(value) => switchMode(value as UserRole)}
      >
        <SelectTrigger className={cn(
            "h-14 w-full border-sidebar-border transition-colors",
            roleBgs[user.activeMode]
        )}>
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-md bg-background shadow-sm", roleColors[user.activeMode])}>
                {roleIcons[user.activeMode]}
            </div>
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Active Intent</p>
              <p className="font-bold text-sm">{roleNames[user.activeMode]}</p>
            </div>
          </div>
        </SelectTrigger>
        <SelectContent>
          {user.availableRoles.map((role) => (
            <SelectItem key={role} value={role}>
              <div className="flex items-center gap-2">
                <span className={roleColors[role]}>{roleIcons[role]}</span>
                <span className="font-medium">{roleNames[role]}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
