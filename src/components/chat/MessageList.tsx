"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChatBubble } from "./ChatBubble";
import { UserBubble } from "./UserBubble";
import { TypingIndicator } from "./TypingIndicator";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { PaymentLink } from "@/components/checkout/PaymentLink";
import { AddressPicker } from "@/components/customer/AddressPicker";
import { OrderHistoryList } from "@/components/customer/OrderHistoryList";
import { OrderTrackingTimeline } from "@/components/customer/OrderTrackingTimeline";
import { GiftMessagePicker } from "@/components/checkout/GiftMessagePicker";
import { parseAssistantMessage } from "@/lib/ai/message-parser";
import type { UIMessage } from "ai";
import type { Product, CustomerAddress, OrderHistoryItem } from "@/lib/types";

interface MessageListProps {
  messages: UIMessage[];
  isLoading: boolean;
  onAddToCart: (product: Product) => void;
  onQuickReply: (text: string) => void;
  onViewProduct?: (product: Product) => void;
  onSelectAddress?: (address: CustomerAddress) => void;
  onNewAddress?: () => void;
  onTrackOrder?: (ref: string) => void;
  onReorder?: (order: OrderHistoryItem) => void;
  onSelectGiftMessage?: (text: string) => void;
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
  onViewProduct,
  onSelectAddress,
  onNewAddress,
  onTrackOrder,
  onReorder,
  onSelectGiftMessage,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 100);
  }, []);

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="relative flex-1 overflow-y-auto px-4 py-4 space-y-4 chat-bg"
    >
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

        if (!parsed.text && !parsed.products.length && !parsed.paymentLink && !parsed.addresses.length && !parsed.orders.length && !parsed.tracking && !hasIncompleteProductBlock) {
          return null;
        }

        return (
          <ChatBubble key={msg.id} content={parsed.text}>
            {parsed.products.length > 0 && (
              <div className="mt-3 -mx-1">
                <ProductCarousel
                  products={parsed.products}
                  onAddToCart={onAddToCart}
                  onView={onViewProduct}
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
            {parsed.addresses.length > 0 && onSelectAddress && onNewAddress && (
              <AddressPicker
                addresses={parsed.addresses}
                onSelect={onSelectAddress}
                onNewAddress={onNewAddress}
              />
            )}
            {parsed.orders.length > 0 && onTrackOrder && onReorder && (
              <OrderHistoryList
                orders={parsed.orders}
                onTrack={onTrackOrder}
                onReorder={onReorder}
              />
            )}
            {parsed.tracking && (
              <OrderTrackingTimeline tracking={parsed.tracking} />
            )}
            {parsed.giftMessages.length > 0 && onSelectGiftMessage && (
              <GiftMessagePicker
                messages={parsed.giftMessages}
                onSelect={onSelectGiftMessage}
              />
            )}
          </ChatBubble>
        );
      })}

      {isLoading && <TypingIndicator />}
      <div ref={bottomRef} />

      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToBottom}
            className="sticky bottom-3 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-brand text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Scroll to bottom"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
