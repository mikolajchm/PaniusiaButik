export interface Product {
  id: number;
  name: string;
  category: 'Kobiety' | 'Mężczyźni' | 'Dzieci' | 'Nowości' | 'Wyprzedaże';
  price: number;
  imageUrl: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: number;
  email: string;
}

export interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
  status: 'Złożone' | 'Wysłane' | 'Dostarczone';
}
