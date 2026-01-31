export type UserRole = 'donor' | 'recycler' | 'artist';

export type GeoPoint = {
  latitude: number;
  longitude: number;
};

export interface User {
  uid: string;
  displayName: string;
  email: string;
  availableRoles: UserRole[];
  activeMode: UserRole;
  location: GeoPoint;
  isCertified: boolean;
}

export type ItemCategory = 'Laptops' | 'Phones' | 'Parts' | 'Other';
export type ItemStatus = 'available' | 'pending' | 'recycled';

export interface Item {
  id: string; // Firestore document ID
  ownerId: string;
  title: string;
  category: ItemCategory;
  condition: 'new' | 'used' | 'broken';
  weightKg: number;
  status: ItemStatus;
  imageUrl: string;
  carbonSaved: number;
  location: GeoPoint;
  createdAt: Date;
}

export interface Impact {
  totalCarbonSaved: number;
  totalItemsRecycled: number;
}
