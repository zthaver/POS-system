export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

export const products: Product[] = [
  { id: 1, name: "Water Bottle 500ml", category: "Drinks", price: 0.5, stock: 120 },
  { id: 2, name: "Orange Juice 1L", category: "Drinks", price: 2.25, stock: 40 },
  { id: 3, name: "Chocolate Bar", category: "Snacks", price: 1.0, stock: 75 },
  { id: 4, name: "Potato Chips", category: "Snacks", price: 1.5, stock: 0 },
  { id: 5, name: "White Bread", category: "Bakery", price: 1.75, stock: 18 },
];