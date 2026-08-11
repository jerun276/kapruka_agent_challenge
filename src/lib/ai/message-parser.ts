import type { Product, CustomerAddress, OrderHistoryItem, OrderTracking } from "@/lib/types";

interface ParsedMessage {
  text: string;
  products: Product[];
  quickReplies: string[];
  paymentLink: { url: string; total: number; orderId: string } | null;
  addresses: CustomerAddress[];
  orders: OrderHistoryItem[];
  tracking: OrderTracking | null;
  budget: number | null;
  giftMessages: { emoji: string; text: string }[];
}

export function stripRawBlocks(raw: string): string {
  let text = raw;
  text = text.replace(/```products\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```quickreplies\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```paymentlink\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```addresses\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```orders\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```tracking\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```budget\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```giftmessages\n[\s\S]*?```/g, "").trim();
  // Strip incomplete blocks still streaming in
  text = text.replace(/```(?:products|quickreplies|paymentlink|addresses|orders|tracking|budget|giftmessages)\n[\s\S]*$/g, "").trim();
  return text;
}

export function parseAssistantMessage(raw: string): ParsedMessage {
  let text = raw;
  let products: Product[] = [];
  let quickReplies: string[] = [];
  let paymentLink: ParsedMessage["paymentLink"] = null;
  let addresses: CustomerAddress[] = [];
  let orders: OrderHistoryItem[] = [];
  let tracking: OrderTracking | null = null;
  let budget: number | null = null;
  let giftMessages: { emoji: string; text: string }[] = [];

  const productsMatch = text.match(/```products\n([\s\S]*?)```/);
  if (productsMatch) {
    try {
      products = JSON.parse(productsMatch[1]);
    } catch {}
    text = text.replace(/```products\n[\s\S]*?```/, "").trim();
  }

  const quickRepliesMatch = text.match(/```quickreplies\n([\s\S]*?)```/);
  if (quickRepliesMatch) {
    try {
      quickReplies = JSON.parse(quickRepliesMatch[1]);
    } catch {}
    text = text.replace(/```quickreplies\n[\s\S]*?```/, "").trim();
  }

  const paymentMatch = text.match(/```paymentlink\n([\s\S]*?)```/);
  if (paymentMatch) {
    try {
      paymentLink = JSON.parse(paymentMatch[1]);
    } catch {}
    text = text.replace(/```paymentlink\n[\s\S]*?```/, "").trim();
  }

  const addressesMatch = text.match(/```addresses\n([\s\S]*?)```/);
  if (addressesMatch) {
    try {
      addresses = JSON.parse(addressesMatch[1]);
    } catch {}
    text = text.replace(/```addresses\n[\s\S]*?```/, "").trim();
  }

  const ordersMatch = text.match(/```orders\n([\s\S]*?)```/);
  if (ordersMatch) {
    try {
      orders = JSON.parse(ordersMatch[1]);
    } catch {}
    text = text.replace(/```orders\n[\s\S]*?```/, "").trim();
  }

  const trackingMatch = text.match(/```tracking\n([\s\S]*?)```/);
  if (trackingMatch) {
    try {
      tracking = JSON.parse(trackingMatch[1]);
    } catch {}
    text = text.replace(/```tracking\n[\s\S]*?```/, "").trim();
  }

  const budgetMatch = text.match(/```budget\n([\s\S]*?)```/);
  if (budgetMatch) {
    try {
      const parsed = JSON.parse(budgetMatch[1]);
      budget = typeof parsed === "number" ? parsed : parsed.amount ?? null;
    } catch {}
    text = text.replace(/```budget\n[\s\S]*?```/, "").trim();
  }

  const giftMessagesMatch = text.match(/```giftmessages\n([\s\S]*?)```/);
  if (giftMessagesMatch) {
    try {
      giftMessages = JSON.parse(giftMessagesMatch[1]);
    } catch {}
    text = text.replace(/```giftmessages\n[\s\S]*?```/, "").trim();
  }

  // Strip any remaining incomplete blocks
  text = text.replace(/```(?:products|quickreplies|paymentlink|addresses|orders|tracking|budget|giftmessages)\n[\s\S]*$/g, "").trim();

  return { text, products, quickReplies, paymentLink, addresses, orders, tracking, budget, giftMessages };
}
