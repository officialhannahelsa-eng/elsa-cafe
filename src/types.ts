export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Bakery' | 'Breakfast' | 'Cold Drinks';
  image: string;
  rating?: number;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
  role: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}
