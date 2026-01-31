'use client';

import Link from 'next/link';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import {
  Home,
  Recycle,
  LogOut,
  Laptop,
  Smartphone,
  Cpu,
  Package,
  MessageSquare,
} from 'lucide-react';
import { useAuth as useAppAuth } from '@/lib/hooks/use-auth';
import { useAuth as useFirebaseAuth } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '../ui/badge';
import { ModeSwitcher } from './mode-switcher';
import { useRouter } from 'next/navigation';

export function SidebarNav() {
  const { user } = useAppAuth();
  const auth = useFirebaseAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };
  
  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="text-lg font-semibold">CycleTech</span>
        </Link>
      </SidebarHeader>
      <ModeSwitcher />
      <SidebarSeparator />
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={true} tooltip="Dashboard">
              <Link href="/">
                <Home />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Marketplace">
              <Link href="/marketplace">
                <MessageSquare />
                Marketplace
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="All Items">
              <Link href="#">
                <Package />
                All Items
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Laptops">
               <Link href="#">
                <Laptop />
                Laptops
               </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Phones">
              <Link href="#">
                <Smartphone />
                Phones
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Parts">
              <Link href="#">
                <Cpu />
                Parts
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Recycled">
              <Link href="#">
                <Recycle />
                Recycled
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          {user && (
            <SidebarMenuItem>
              <SidebarMenuButton href="#" size="lg">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/8.x/bottts/svg?seed=${user.uid}`} alt={user.displayName} />
                  <AvatarFallback>{user.displayName ? user.displayName.charAt(0) : 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold">{user.displayName}</span>
                  <Badge 
                    variant={user.isCertified && user.activeMode === 'recycler' ? 'secondary' : 'outline'} 
                    className={user.isCertified && user.activeMode === 'recycler' ? 'border-green-500/50 text-green-700' : ''}
                  >
                    {user.isCertified && user.activeMode === 'recycler' ? 'Certified' : user.activeMode.charAt(0).toUpperCase() + user.activeMode.slice(1)}
                  </Badge>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip="Log Out">
              <LogOut />
              Log Out
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
