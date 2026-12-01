export type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
  category: string;
  isOnSale: boolean;
};
