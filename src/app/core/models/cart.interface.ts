export interface CartItem {
  id: string;
  product: any;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
}

export interface AddToCartPayload {
  productId: string;
  quantity: number;
}

export interface UpdateCartPayload {
  productId: string;
  quantity: number;
}