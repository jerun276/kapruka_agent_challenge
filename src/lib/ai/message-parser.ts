import type { Product } from "@/lib/types";

interface ParsedMessage {
  text: string;
  products: Product[];
  quickReplies: string[];
  paymentLink: { url: string; total: number; orderId: string } | null;
}

export function stripRawBlocks(raw: string): string {
  let text = raw;
  text = text.replace(/```products\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```quickreplies\n[\s\S]*?```/g, "").trim();
  text = text.replace(/```paymentlink\n[\s\S]*?```/g, "").trim();
  // Strip incomplete blocks still streaming in
  text = text.replace(/```(?:products|quickreplies|paymentlink)\n[\s\S]*$/g, "").trim();
  return text;
}

export function parseAssistantMessage(raw: string): ParsedMessage {
  let text = raw;
  let products: Product[] = [];
  let quickReplies: string[] = [];
  let paymentLink: ParsedMessage["paymentLink"] = null;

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

  // Strip any remaining incomplete blocks
  text = text.replace(/```(?:products|quickreplies|paymentlink)\n[\s\S]*$/g, "").trim();

  return { text, products, quickReplies, paymentLink };
}
