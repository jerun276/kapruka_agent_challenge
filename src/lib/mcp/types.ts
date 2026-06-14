export interface MCPProduct {
  id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
  category?: string;
  url?: string;
}

export interface MCPDeliveryQuote {
  available: boolean;
  fee: number;
  estimatedDays: number;
  message?: string;
}

export interface MCPOrder {
  orderId: string;
  paymentUrl: string;
  total: number;
  status: string;
}

export interface MCPOrderStatus {
  orderId: string;
  status: string;
  items: string[];
  trackingInfo?: string;
}
