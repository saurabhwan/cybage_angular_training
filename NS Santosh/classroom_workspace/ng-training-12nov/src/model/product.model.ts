export interface Product {
    id: number;
    name: string;
    description?: string;   // optional
    price: number;
    inStock: boolean;
    category: string;
    tags?: string[];        // optional
    createdAt: Date;
  }
  