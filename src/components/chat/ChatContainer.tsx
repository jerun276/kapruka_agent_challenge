"use client";

import { useChat } from "@ai-sdk/react";
import { useCallback, useMemo, useEffect, useRef } from "react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Header } from "@/components/layout/Header";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { QuickReplies } from "./QuickReplies";
import { CartSummary } from "@/components/cart/CartSummary";
import { ProductModal } from "@/components/products/ProductModal";
import { GiftWrapAnimation } from "@/components/ui/GiftWrapAnimation";
import { useCart } from "@/hooks/useCart";
import { parseAssistantMessage } from "@/lib/ai/message-parser";
import { useState } from "react";
import type { Product, CustomerAddress, OrderHistoryItem } from "@/lib/types";

const INITIAL_GREETING: UIMessage = {
  id: "greeting",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Hey \u{1F44B} I'm Kapru — your gift-finding buddy at Kapruka. Tell me who you're shopping for and I'll find something they'll love \u{1F381}\n\n```quickreplies\n[\"\u{1F381} Find a gift\", \"\u{1F50D} Browse products\", \"\u{1F44B} Returning customer\", \"\u{1F6D2} Track my order\"]\n```",
    },
  ],
};

const INITIAL_QUICK_REPLIES = [
  "🎁 Find a gift",
  "🔍 Browse products",
  "👋 Returning customer",
  "🛒 Track my order",
];

const FALLBACK_QUICK_REPLIES = [
  "Show me more options",
  "Add to cart",
  "I want to checkout",
  "Help me choose",
];

const transport = new DefaultChatTransport({ api: "/api/chat" });

export function ChatContainer() {
  const [cartOpen, setCartOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [showGiftWrap, setShowGiftWrap] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const { addProduct, count, clearCart, setBudget } = useCart();
  const orderPlacedRef = useRef(false);

  useEffect(() => {
    clearCart();
  }, []);

  const { messages, sendMessage, status, error } = useChat({
    transport,
    messages: [INITIAL_GREETING],
  });

  const isLoading = status === "streaming" || status === "submitted";
  const retryCountRef = useRef(0);

  useEffect(() => {
    if (isLoading || messages.length < 2) return;
    const last = messages[messages.length - 1];
    if (last.role !== "assistant") return;

    const textContent = last.parts
      .filter((part): part is { type: "text"; text: string } => part.type === "text")
      .map((part) => part.text)
      .join("")
      .trim();

    if (!textContent && retryCountRef.current < 1) {
      retryCountRef.current++;
      const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
      if (lastUserMsg) {
        const userText = lastUserMsg.parts
          .filter((part): part is { type: "text"; text: string } => part.type === "text")
          .map((part) => part.text)
          .join("");
        if (userText) {
          sendMessage({ text: userText });
        }
      }
    } else if (textContent) {
      retryCountRef.current = 0;
    }
  }, [messages, isLoading, sendMessage]);

  const handleSend = useCallback(
    (text: string) => {
      sendMessage({ text });
    },
    [sendMessage]
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      addProduct(product);
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 600);
      sendMessage({ text: `Added "${product.name}" to my cart` });
    },
    [addProduct, sendMessage]
  );

  const handleSelectAddress = useCallback(
    (address: CustomerAddress) => {
      sendMessage({
        text: `I'd like to deliver to ${address.name} at ${address.address}, ${address.city} (${address.phone})`,
      });
    },
    [sendMessage]
  );

  const handleNewAddress = useCallback(() => {
    sendMessage({ text: "I want to use a new address" });
  }, [sendMessage]);

  const handleTrackOrder = useCallback(
    (ref: string) => {
      sendMessage({ text: `Track my order ${ref}` });
    },
    [sendMessage]
  );

  const handleReorder = useCallback(
    (order: OrderHistoryItem) => {
      sendMessage({ text: `I'd like to reorder from ${order.ref} (${order.items}) — send to ${order.recipient}` });
    },
    [sendMessage]
  );

  const handleSelectGiftMessage = useCallback(
    (text: string) => {
      sendMessage({ text: `Gift message: "${text}"` });
    },
    [sendMessage]
  );

  const lastAssistantMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") return messages[i];
    }
    return null;
  }, [messages]);

  const currentQuickReplies = useMemo(() => {
    if (!lastAssistantMessage) return INITIAL_QUICK_REPLIES;
    const textContent = lastAssistantMessage.parts
      .filter(
        (part): part is { type: "text"; text: string } => part.type === "text"
      )
      .map((part) => part.text)
      .join("");
    const parsed = parseAssistantMessage(textContent);
    if (parsed.quickReplies.length > 0) return parsed.quickReplies;

    if (parsed.products.length > 0) {
      return ["Tell me more about the first one", "Show cheaper options", "Add to cart", "Search something else"];
    }
    if (textContent.toLowerCase().includes("delivery address") || textContent.toLowerCase().includes("recipient")) {
      return ["🏠 Use saved address", "❌ Cancel order"];
    }
    if (textContent.toLowerCase().includes("full name") || textContent.toLowerCase().includes("phone number") || textContent.toLowerCase().includes("sender")) {
      return ["❌ Cancel order"];
    }
    if (textContent.toLowerCase().includes("order") || textContent.toLowerCase().includes("checkout")) {
      return ["Yes, proceed", "Change address", "Add more items", "Cancel"];
    }
    return FALLBACK_QUICK_REPLIES;
  }, [lastAssistantMessage]);

  useEffect(() => {
    if (!lastAssistantMessage || isLoading) return;
    const textContent = lastAssistantMessage.parts
      .filter((part): part is { type: "text"; text: string } => part.type === "text")
      .map((part) => part.text)
      .join("");
    if (textContent.includes("```paymentlink") && !orderPlacedRef.current) {
      orderPlacedRef.current = true;
      clearCart();
      setShowGiftWrap(true);
    }
    const parsed = parseAssistantMessage(textContent);
    if (parsed.budget !== null) {
      setBudget(parsed.budget);
    }
  }, [lastAssistantMessage, isLoading, clearCart, setBudget]);

  return (
    <div className="h-full flex flex-col">
      <Header
        cartCount={count}
        onCartClick={() => setCartOpen(true)}
        cartBounce={cartBounce}
      />

      <MessageList
        messages={messages}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        onQuickReply={handleSend}
        onViewProduct={setViewProduct}
        onSelectAddress={handleSelectAddress}
        onNewAddress={handleNewAddress}
        onTrackOrder={handleTrackOrder}
        onReorder={handleReorder}
        onSelectGiftMessage={handleSelectGiftMessage}
      />

      {error && (
        <div className="mx-4 mb-2 flex items-start gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-500 shrink-0 mt-0.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <div>
            <p className="font-medium text-red-700">Something went wrong</p>
            <p className="text-red-600/80 text-xs mt-0.5">
              {error.message.includes("fetch") || error.message.includes("network")
                ? "Couldn't reach the server. Please check your connection and try again."
                : error.message.includes("429")
                ? "Too many requests. Please wait a moment and try again."
                : "An unexpected error occurred. Please try sending your message again."}
            </p>
          </div>
        </div>
      )}

      {currentQuickReplies.length > 0 && !isLoading && (
        <QuickReplies options={currentQuickReplies} onSelect={handleSend} />
      )}

      <ChatInput
        onSend={handleSend}
        disabled={isLoading}
        placeholder="Type a message..."
      />

      <CartSummary open={cartOpen} onClose={() => setCartOpen(false)} />

      <ProductModal
        product={viewProduct}
        onClose={() => setViewProduct(null)}
        onAdd={handleAddToCart}
      />

      <AnimatePresence>
        {showGiftWrap && (
          <GiftWrapAnimation
            onComplete={() => {
              setShowGiftWrap(false);
              confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 },
                colors: ["#402970", "#f8da08", "#ffffff", "#2d1d50"],
              });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
