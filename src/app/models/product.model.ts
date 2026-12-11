export type ProductCategory = 'pc' | 'laptop' | 'monitor' | 'peripheral' | 'component';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
  specs: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
