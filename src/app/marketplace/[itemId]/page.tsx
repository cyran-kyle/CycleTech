
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { MainLayout } from '@/components/dashboard/main-layout';
import { AuthGate } from '@/components/auth/auth-gate';
import { useDoc, useCollection, useFirebase, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { useAuth } from '@/lib/hooks/use-auth';
import type { Item, Bid, Message } from '@/lib/types';
import { doc, collection, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Gavel, MessageSquare, Send } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';
import { Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

function BiddingSection({ item }: { item: Item }) {
    const { firestore } = useFirebase();
    const { user } = useAuth();
    const { toast } = useToast();
    const [bidAmount, setBidAmount] = useState('');
    const [swapOffer, setSwapOffer] = useState('');

    const bidsQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'items', item.id, 'bids'), orderBy('createdAt', 'desc')) : null,
        [firestore, item.id]
    );
    const { data: bids, isLoading: bidsLoading } = useCollection<Bid>(bidsQuery);

    const handlePlaceBid = () => {
        if (!firestore || !user || !bidAmount) return;
        const bidsCollection = collection(firestore, 'items', item.id, 'bids');
        const newBid: Omit<Bid, 'id'> = {
            proposerId: user.uid,
            proposerName: user.displayName,
            type: 'bid',
            bidAmount: parseFloat(bidAmount),
            status: 'pending',
            createdAt: serverTimestamp(),
        };
        addDocumentNonBlocking(bidsCollection, newBid);
        toast({ title: 'Bid Placed!', description: `Your bid of $${bidAmount} has been placed.` });
        setBidAmount('');
    };

    const handleOfferSwap = () => {
        if (!firestore || !user || !swapOffer) return;
        const bidsCollection = collection(firestore, 'items', item.id, 'bids');
        const newSwap: Omit<Bid, 'id'> = {
            proposerId: user.uid,
            proposerName: user.displayName,
            type: 'swap',
            swapOffer: swapOffer,
            status: 'pending',
            createdAt: serverTimestamp(),
        };
        addDocumentNonBlocking(bidsCollection, newSwap);
        toast({ title: 'Swap Offered!', description: 'Your swap offer has been sent.' });
        setSwapOffer('');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Gavel /> Bidding & Swapping</CardTitle>
                <CardDescription>Place a bid or offer an item to swap.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {item.biddingEnabled && (
                    <div className="space-y-2">
                        <h4 className="font-semibold">Place a Bid</h4>
                        <div className="flex gap-2">
                            <Input type="number" placeholder="Bid amount ($)" value={bidAmount} onChange={e => setBidAmount(e.target.value)} />
                            <Button onClick={handlePlaceBid}>Place Bid</Button>
                        </div>
                    </div>
                )}
                {item.swappingEnabled && (
                    <div className="space-y-2">
                        <h4 className="font-semibold">Offer a Swap</h4>
                        <div className="flex gap-2">
                            <Input placeholder="What would you like to swap?" value={swapOffer} onChange={e => setSwapOffer(e.target.value)} />
                            <Button onClick={handleOfferSwap}>Offer Swap</Button>
                        </div>
                    </div>
                )}
                 <Separator />
                <div className="space-y-4">
                    <h4 className="font-semibold">Current Offers</h4>
                    {bidsLoading && <Skeleton className="h-10 w-full" />}
                    {!bidsLoading && (!bids || bids.length === 0) && <p className="text-sm text-muted-foreground">No offers yet.</p>}
                    <ul className="space-y-3">
                        {bids?.map(bid => (
                            <li key={bid.id} className="flex items-center justify-between text-sm">
                                <div>
                                    <span className="font-semibold">{bid.proposerName}</span>
                                    <span className="text-muted-foreground"> offered </span>
                                    {bid.type === 'bid' ? (
                                        <span className="font-bold text-primary">${bid.bidAmount}</span>
                                    ) : (
                                        <span className="italic">'{bid.swapOffer}'</span>
                                    )}
                                </div>
                                <span className="text-xs text-muted-foreground">
                                    {bid.createdAt && formatDistanceToNow((bid.createdAt as Timestamp).toDate(), { addSuffix: true })}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}

function ChatSection({ itemId }: { itemId: string }) {
    const { firestore } = useFirebase();
    const { user } = useAuth();
    const { toast } = useToast();
    const [message, setMessage] = useState('');

    const messagesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'items', itemId, 'messages'), orderBy('createdAt', 'asc')) : null,
        [firestore, itemId]
    );
    const { data: messages, isLoading: messagesLoading } = useCollection<Message>(messagesQuery);

    const handleSendMessage = () => {
        if (!firestore || !user || !message.trim()) return;
        const messagesCollection = collection(firestore, 'items', itemId, 'messages');
        const newMessage: Omit<Message, 'id'> = {
            senderId: user.uid,
            senderName: user.displayName,
            text: message,
            createdAt: serverTimestamp(),
        };
        addDocumentNonBlocking(messagesCollection, newMessage);
        setMessage('');
    };

    return (
        <Card className="flex flex-col h-[600px]">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><MessageSquare /> Item Chat</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto space-y-4">
                {messagesLoading && <Skeleton className="h-full w-full" />}
                 {!messagesLoading && (!messages || messages.length === 0) && <div className="flex h-full items-center justify-center"><p className="text-sm text-muted-foreground">No messages yet. Start the conversation!</p></div>}
                {messages?.map(msg => (
                    <div key={msg.id} className={`flex items-start gap-3 ${msg.senderId === user?.uid ? 'justify-end' : ''}`}>
                         {msg.senderId !== user?.uid && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://api.dicebear.com/8.x/bottts/svg?seed=${msg.senderId}`} />
                                <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                            </Avatar>
                         )}
                        <div className={`rounded-lg px-3 py-2 max-w-sm ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            <p className="text-sm font-semibold">{msg.senderName}</p>
                            <p className="text-sm">{msg.text}</p>
                            <p className={`text-xs opacity-70 mt-1 ${msg.senderId === user?.uid ? 'text-right' : ''}`}>
                               {msg.createdAt && formatDistanceToNow((msg.createdAt as Timestamp).toDate(), { addSuffix: true })}
                            </p>
                        </div>
                        {msg.senderId === user?.uid && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://api.dicebear.com/8.x/bottts/svg?seed=${msg.senderId}`} />
                                <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                            </Avatar>
                         )}
                    </div>
                ))}
            </CardContent>
            <CardFooter>
                 <div className="flex w-full items-center space-x-2">
                    <Textarea placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} onKeyDown={(e) => {if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); }}} />
                    <Button onClick={handleSendMessage} size="icon"><Send className="h-4 w-4" /></Button>
                </div>
            </CardFooter>
        </Card>
    );
}

export default function MarketplaceItemPage() {
    const params = useParams();
    const itemId = params.itemId as string;
    const { firestore } = useFirebase();

    const itemRef = useMemoFirebase(
        () => firestore && itemId ? doc(firestore, 'items', itemId) : null,
        [firestore, itemId]
    );
    const { data: item, isLoading: itemLoading } = useDoc<Item>(itemRef);

    if (itemLoading) {
        return (
            <AuthGate>
                <MainLayout>
                    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                         <Skeleton className="h-10 w-1/2" />
                         <Skeleton className="h-6 w-3/4" />
                         <div className="grid gap-8 pt-4 md:grid-cols-2">
                            <Skeleton className="h-96" />
                            <Skeleton className="h-96" />
                         </div>
                    </div>
                </MainLayout>
            </AuthGate>
        )
    }

    if (!item) {
        return (
             <AuthGate>
                <MainLayout>
                    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8 text-center">
                        <h2 className="text-2xl font-bold">Item not found</h2>
                        <p>This item may have been removed or does not exist.</p>
                        <Button asChild><Link href="/">Go to Dashboard</Link></Button>
                    </div>
                </MainLayout>
            </AuthGate>
        )
    }

    return (
        <AuthGate>
            <MainLayout>
                <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight">{item.title}</h2>
                        <p className="text-muted-foreground">{item.description}</p>
                    </div>
                     <div className="relative aspect-video max-h-96 w-full overflow-hidden rounded-lg">
                        <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                        {(item.biddingEnabled || item.swappingEnabled) ? <BiddingSection item={item} /> : <div />}
                        <ChatSection itemId={item.id} />
                    </div>
                </div>
            </MainLayout>
        </AuthGate>
    );
}
