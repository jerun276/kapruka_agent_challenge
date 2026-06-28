"use client";

import { useRef, useEffect } from "react";
import { ChatBubble } from "./ChatBubble";
import { UserBubble } from "./UserBubble";
import { TypingIndicator } from "./TypingIndicator";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { PaymentLink } from "@/components/checkout/PaymentLink";
import { parseAssistantMessage } from "@/lib/ai/message-parser";
import type { UIMessage } from "ai";
import type { Product } from "@/lib/types";

interface MessageListProps {
  messages: UIMessage[];
  isLoading: boolean;
  onAddToCart: (product: Product) => void;
  onQuickReply: (text: string) => void;
}

function getTextContent(message: UIMessage): string {
  return message.parts
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function ProductSkeleton() {
  return (
    <div className="mt-3 -mx-1 flex gap-3 overflow-hidden">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="min-w-45 h-55 rounded-2xl bg-surface animate-pulse"
        />
      ))}
    </div>
  );
}

export function MessageList({
  messages,
  isLoading,
  onAddToCart,
  onQuickReply,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
      {messages.map((msg, index) => {
        const textContent = getTextContent(msg);

        if (msg.role === "user") {
          return <UserBubble key={msg.id} content={textContent} />;
        }

        const parsed = parseAssistantMessage(textContent);
        const isLastMessage = index === messages.length - 1;
        const hasIncompleteProductBlock =
          isLastMessage &&
          isLoading &&
          /```products\n[\s\S]*$/.test(textContent) &&
          parsed.products.length === 0;

        if (!parsed.text && !parsed.products.length && !parsed.paymentLink && !hasIncompleteProductBlock) {
          return null;
        }

        return (
          <ChatBubble key={msg.id} content={parsed.text}>
            {parsed.products.length > 0 && (
              <div className="mt-3 -mx-1">
                <ProductCarousel
                  products={parsed.products}
                  onAddToCart={onAddToCart}
                />
              </div>
            )}
            {hasIncompleteProductBlock && <ProductSkeleton />}
            {parsed.paymentLink && (
              <PaymentLink
                url={parsed.paymentLink.url}
                total={parsed.paymentLink.total}
                orderId={parsed.paymentLink.orderId}
              />
            )}
          </ChatBubble>
        );
      })}

      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
