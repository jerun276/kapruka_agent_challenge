export type Language = "en" | "si" | "tanglish" | "taminglish";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

export interface DeliveryInfo {
  recipientName: string;
  address: string;
  city: string;
  district: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  description: string;
  category: string;
  inStock?: boolean;
  stockLevel?: "high" | "medium" | "low" | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: Product[];
  quickReplies?: string[];
}
