export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'fruit' | 'vegetable';
  seasons: Season[];
  description: string;
  unit: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Season = 'summer' | 'autumn' | 'winter' | 'spring';

export interface SeasonInfo {
  name: string;
  months: string;
  description: string;
  color: string;
}