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
        <SelectTrigger className="h-12 w-full border-sidebar-border bg-sidebar-accent">
          <div className="flex items-center gap-2">
            {roleIcons[user.activeMode]}
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Active Mode</p>
              <p className="font-semibold">{roleNames[user.activeMode]}</p>
            </div>
          </div>
        </SelectTrigger>
        <SelectContent>
          {user.availableRoles.map((role) => (
            <SelectItem key={role} value={role}>
              <div className="flex items-center gap-2">
                {roleIcons[role]}
                <span>{roleNames[role]}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
