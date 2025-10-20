export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  farmer: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type View = 'list' | 'detail' | 'cart';

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}

export type UserRole = 'buyer' | 'seller';

export interface User {
  username: string;
  role: UserRole;
}
