'use client';

import Image from 'next/image';
import Link from 'next/link';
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
  Gavel,
  Repeat,
  Info,
} from 'lucide-react';
import type { Item, ItemStatus } from '@/lib/types';
import { useAuth as useAppAuth } from '@/lib/hooks/use-auth';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { Timestamp, doc, serverTimestamp, increment } from 'firebase/firestore';
import { useFirebase, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { calculateCarbonSavings, getCarbonBreakdown } from '@/lib/carbon';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
  reserved: {
    label: 'Reserved',
    icon: <Clock className="h-3 w-3" />,
    className: 'border-purple-500/50 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    badgeClassName: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  },
  recycled: {
    label: 'Recycled',
    icon: <Recycle className="h-3 w-3" />,
    className: 'border-blue-500/50 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    badgeClassName: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  },
};

export function ItemCard({ item }: { item: Item }) {
  const { user } = useAppAuth();
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const isOwner = user?.uid === item.ownerId;
  const canRecycle = user?.isCertified && user?.activeMode === 'recycler';
  const isClaimedByMe = item.claimedBy && user?.uid === item.claimedBy;

  const createdAtDate = item.createdAt instanceof Timestamp ? item.createdAt.toDate() : item.createdAt;
  const carbon = getCarbonBreakdown(item.weightKg, item.category);

  const handleDelete = () => {
    if (!firestore) return;
    const itemRef = doc(firestore, 'items', item.id);
    deleteDocumentNonBlocking(itemRef);
    toast({
        title: "Item Deleted",
        description: `${item.title} has been removed.`,
        variant: "destructive"
    })
  }

  const handleClaimItem = () => {
    if (!firestore || !user) return;
    const itemRef = doc(firestore, 'items', item.id);

    updateDocumentNonBlocking(itemRef, { 
        status: 'pending',
        claimedBy: user.uid,
        claimedAt: serverTimestamp(),
    });
    
    toast({
        title: "Item Claimed!",
        description: `You have claimed ${item.title}.`,
    })
  }

  const handleMarkAsRecycled = () => {
     if (!firestore || !user) return;
     const itemRef = doc(firestore, 'items', item.id);
     const userRef = doc(firestore, 'users', user.uid);
     const globalRef = doc(firestore, 'impact', 'global');
     const carbonSaved = carbon.total;

     updateDocumentNonBlocking(itemRef, { 
        status: 'recycled',
        carbonSaved: carbonSaved,
        updatedAt: serverTimestamp(),
     });

     // Update user stats
     updateDocumentNonBlocking(userRef, {
        'stats.itemsRecycled': increment(1),
        'stats.carbonSaved': increment(carbonSaved)
     });

     // Update global stats
     updateDocumentNonBlocking(globalRef, {
        totalItemsRecycled: increment(1),
        totalCarbonSaved: increment(carbonSaved),
        lastCalculated: serverTimestamp()
     });
     
     toast({
        title: "Item Recycled!",
        description: `${item.title} has been marked as recycled. ${carbonSaved}kg CO₂ saved!`,
     })
  }

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-md h-full">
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
            <div className="flex items-center gap-2 mb-2 flex-wrap">
                <Badge variant="outline" className="flex w-fit items-center gap-1">
                    {categoryIcons[item.category]} {item.category}
                </Badge>
                {item.biddingEnabled && <Badge variant="secondary" className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200"><Gavel className="h-3 w-3 mr-1"/> Bidding</Badge>}
                {item.swappingEnabled && <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"><Repeat className="h-3 w-3 mr-1"/> Swap</Badge>}
            </div>
          <CardTitle className="text-lg leading-tight line-clamp-1">{item.title}</CardTitle>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{`Lat: ${item.location.latitude.toFixed(2)}, Lon: ${item.location.longitude.toFixed(2)}`}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-medium text-accent-foreground/80">
                <Leaf className="h-4 w-4 text-accent" />
                <span>Est. {carbon.total}kg CO₂ savings</span>
            </div>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Info className="h-4 w-4 cursor-help opacity-50 hover:opacity-100" />
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="text-xs">Based on {item.category} multiplier:</p>
                        <p className="font-mono text-[10px] mt-1">{carbon.explanation}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <div className="text-xs text-muted-foreground">
            {createdAtDate ? `Posted ${formatDistanceToNow(createdAtDate, { addSuffix: true })}` : 'Just now'}
        </div>
        <div className="flex items-center gap-2">
            {item.status === 'available' && !isOwner && !item.biddingEnabled && !item.swappingEnabled && (
                <Button size="sm" onClick={handleClaimItem}>Claim</Button>
            )}
            { (item.biddingEnabled || item.swappingEnabled || isOwner) && 
                <Button size="sm" variant="outline" asChild>
                    <Link href={`/marketplace/${item.id}`}>View Details</Link>
                </Button>
            }
            {item.status === 'pending' && isClaimedByMe && <Button size="sm" variant="secondary" disabled>Claimed</Button>}
            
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
                      <DropdownMenuItem onClick={handleDelete} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </>
                  )}
                  {canRecycle && item.status !== 'recycled' && (
                     <>
                      {isOwner && <DropdownMenuSeparator />}
                      <DropdownMenuItem onClick={handleMarkAsRecycled}>
                        <Recycle className="mr-2 h-4 w-4 text-primary" />
                        <span className="text-primary font-semibold">Verify & Recycle</span>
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
