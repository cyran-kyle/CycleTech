'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Laptop,
  Smartphone,
  Cpu,
  HelpCircle,
  MoreHorizontal,
  MapPin,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  Recycle,
  Leaf,
} from 'lucide-react';
import type { Item, ItemStatus } from '@/lib/types';
import { useAuth } from '@/lib/hooks/use-auth';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

const categoryIcons = {
  Laptops: <Laptop className="h-4 w-4" />,
  Phones: <Smartphone className="h-4 w-4" />,
  Parts: <Cpu className="h-4 w-4" />,
  Other: <HelpCircle className="h-4 w-4" />,
};

const statusConfig: Record<
  ItemStatus,
  { label: string; icon: React.ReactNode; className: string, badgeClassName: string }
> = {
  available: {
    label: 'Available',
    icon: <CheckCircle className="h-3 w-3" />,
    className: 'border-green-500/50 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300',
    badgeClassName: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
  },
  pending: {
    label: 'Pending',
    icon: <Clock className="h-3 w-3" />,
    className: 'border-yellow-500/50 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
    badgeClassName: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  },
  recycled: {
    label: 'Recycled',
    icon: <Recycle className="h-3 w-3" />,
    className: 'border-blue-500/50 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    badgeClassName: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  },
};

export function ItemCard({ item }: { item: Item }) {
  const { user } = useAuth();
  const isOwner = user?.uid === item.ownerId;
  const canRecycle = user?.isCertified && user.role === 'recycler';

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint="e-waste item"
          />
           <div
            className={cn(
              "absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
              statusConfig[item.status].className
            )}
          >
            {statusConfig[item.status].icon}
            {statusConfig[item.status].label}
          </div>
        </div>
        <div className="p-4 pb-2">
          <Badge variant="outline" className="mb-2 flex w-fit items-center gap-1">
            {categoryIcons[item.category]} {item.category}
          </Badge>
          <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{`Lat: ${item.location.latitude.toFixed(2)}, Lon: ${item.location.longitude.toFixed(2)}`}</span>
          </div>
          {item.status === 'recycled' && (
             <div className="flex items-center gap-2 font-medium text-accent-foreground/80">
              <Leaf className="h-4 w-4 text-accent" />
              <span>{item.carbonSaved}kg CO₂ saved</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <div className="text-xs text-muted-foreground">
            Posted {formatDistanceToNow(item.createdAt, { addSuffix: true })}
        </div>
        <div className="flex items-center gap-2">
            {item.status === 'available' && <Button size="sm">Claim Item</Button>}
            {(isOwner || canRecycle) && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {isOwner && (
                    <>
                      <DropdownMenuItem>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </>
                  )}
                  {canRecycle && item.status !== 'recycled' && (
                     <>
                      {isOwner && <DropdownMenuSeparator />}
                      <DropdownMenuItem>
                        <Recycle className="mr-2 h-4 w-4 text-primary" />
                        <span className="text-primary">Mark as Recycled</span>
                      </DropdownMenuItem>
                     </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
        </div>
      </CardFooter>
    </Card>
  );
}
