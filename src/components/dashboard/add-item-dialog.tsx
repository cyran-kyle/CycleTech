'use client';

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
import { useAuth } from '@/lib/hooks/use-auth';

export function AddItemDialog() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          List an Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>List a New E-Waste Item</DialogTitle>
          <DialogDescription>
            Provide details about the item you want to list on the marketplace.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" placeholder="e.g., Old ThinkPad T480" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Select>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Laptops">Laptops</SelectItem>
                <SelectItem value="Phones">Phones</SelectItem>
                <SelectItem value="Parts">Parts</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="weight" className="text-right">
              Weight (kg)
            </Label>
            <Input id="weight" type="number" placeholder="e.g., 1.5" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="picture" className="text-right">
              Image
            </Label>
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
      </DialogContent>
    </Dialog>
  );
}
