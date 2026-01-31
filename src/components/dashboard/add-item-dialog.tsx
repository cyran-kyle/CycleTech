'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlusCircle, Upload } from 'lucide-react';
import { useAuth as useAppAuth } from '@/lib/hooks/use-auth';
import { useFirebase } from '@/firebase';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { collection, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';
import { Checkbox } from '../ui/checkbox';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const itemSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters long."),
    category: z.enum(['Laptops', 'Phones', 'Parts', 'Other']),
    condition: z.enum(['new', 'used', 'broken']),
    weightKg: z.preprocess(
        (val) => Number(String(val)),
        z.number().positive("Weight must be a positive number.")
    ),
    description: z.string().min(10, "Description must be at least 10 characters long."),
    biddingEnabled: z.boolean().optional(),
    swappingEnabled: z.boolean().optional(),
});

type ItemFormData = z.infer<typeof itemSchema>;

export function AddItemDialog() {
  const { user } = useAppAuth();
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const { control, handleSubmit, register, formState: { errors } } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
        biddingEnabled: false,
        swappingEnabled: false,
    }
  });

  const onSubmit = (data: ItemFormData) => {
    if (!user || !firestore) return;

    const itemsCollection = collection(firestore, 'items');
    const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];
    
    const newItem = {
      ...data,
      ownerId: user.uid,
      status: 'available',
      imageUrl: randomImage.imageUrl,
      carbonSaved: 0,
      location: user.location,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    addDocumentNonBlocking(itemsCollection, newItem);
    
    toast({
        title: "Item Listed!",
        description: `${data.title} is now on the marketplace.`,
    });
    setOpen(false);
  };

  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          List an Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>List a New E-Waste Item</DialogTitle>
          <DialogDescription>
            Provide details about the item you want to list on the marketplace.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="space-y-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g., Old ThinkPad T480" {...register('title')} />
              {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="category">Category</Label>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Laptops">Laptops</SelectItem>
                            <SelectItem value="Phones">Phones</SelectItem>
                            <SelectItem value="Parts">Parts</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                )}
              />
              {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
            </div>
             <div className="space-y-1">
              <Label htmlFor="condition">Condition</Label>
              <Controller
                name="condition"
                control={control}
                render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a condition" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="used">Used</SelectItem>
                            <SelectItem value="broken">Broken</SelectItem>
                        </SelectContent>
                    </Select>
                )}
              />
              {errors.condition && <p className="text-xs text-destructive">{errors.condition.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input id="weight" type="number" step="0.1" placeholder="e.g., 1.5" {...register('weightKg')} />
              {errors.weightKg && <p className="text-xs text-destructive">{errors.weightKg.message}</p>}
            </div>
             <div className="space-y-1">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe the item, its condition, and any issues." {...register('description')} />
              {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
            </div>
            <div className="space-y-1">
              <Label>Marketplace Options</Label>
              <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Controller
                        name="biddingEnabled"
                        control={control}
                        render={({ field }) => (
                            <Checkbox id="biddingEnabled" checked={field.value} onCheckedChange={field.onChange} />
                        )}
                    />
                    <Label htmlFor="biddingEnabled" className="font-normal">Enable Bidding</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Controller
                        name="swappingEnabled"
                        control={control}
                        render={({ field }) => (
                            <Checkbox id="swappingEnabled" checked={field.value} onCheckedChange={field.onChange} />
                        )}
                    />
                    <Label htmlFor="swappingEnabled" className="font-normal">Allow Swapping</Label>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="picture">Image</Label>
              <div className="col-span-3">
                  <Button asChild variant="outline" className="w-full">
                      <label htmlFor="file-upload" className="cursor-pointer">
                          <Upload className="mr-2 h-4 w-4" /> Upload Image
                      </label>
                  </Button>
                  <Input id="file-upload" type="file" className="hidden" />
                  <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB. This is a demo; upload is not functional.</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">List Item</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

    