
export type Language = 'fr' | 'ar';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface Product {
  id: string;
  name: { fr: string; ar: string };
  category: { fr: string; ar: string };
  collection?: { fr: string; ar: string };
  description: { fr: string; ar: string };
  pricePerMeter: number;
  image: string;
  images?: string[]; // Multiple images for the carousel
  type: string;
  color: string;
  pattern: 'uni' | 'motif' | 'texture';
  isBestSeller?: boolean;
  stockStatus: StockStatus;
  model3d?: string; // URL to a GLB/GLTF model
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface InspirationItem {
  id: string;
  title: { fr: string; ar: string };
  image: string;
  roomType: 'living' | 'bedroom' | 'office' | 'dining';
  style: 'modern' | 'traditional' | 'bohemian';
  relatedProductIds: string[];
}

export interface HeadingStyle {
  id: string;
  name: { fr: string; ar: string };
  image: string;
}

export interface BlogPost {
  id: string;
  title: { fr: string; ar: string };
  synopsis: { fr: string; ar: string };
  content: { fr: string; ar: string };
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  keywords: string[];
}

export interface Translation {
  [key: string]: {
    fr: string;
    ar: string;
  };
}
