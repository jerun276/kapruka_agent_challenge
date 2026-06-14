"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useCallback, useMemo } from "react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { Header } from "@/components/layout/Header";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { QuickReplies } from "./QuickReplies";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart } from "@/hooks/useCart";
import { detectLanguage } from "@/lib/language/detector";
import { parseAssistantMessage } from "@/lib/ai/message-parser";
import type { Language, Product } from "@/lib/types";

const INITIAL_GREETING: UIMessage = {
  id: "greeting",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Hey \u{1F44B} I'm Kapru — your gift-finding buddy at Kapruka. Tell me who you're shopping for and I'll find something they'll love \u{1F381}\n\n```quickreplies\n[\"\u{1F381} Find a gift\", \"\u{1F50D} Browse products\", \"\u{1F6D2} Track my order\", \"\u{1F4AC} Just browsing\"]\n```",
    },
  ],
};

export function ChatContainer() {
  const [language, setLanguage] = useState<Language>("en");
  const [cartOpen, setCartOpen] = useState(false);
  const { addProduct, count } = useCart();

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { language },
      }),
    [language]
  );

  const { messages, sendMessage, status } = useChat({
    transport,
    messages: [INITIAL_GREETING],
  });

  const isLoading = status === "streaming" || status === "submitted";

  const handleSend = useCallback(
    (text: string) => {
      const detected = detectLanguage(text);
      if (detected !== "en") {
        setLanguage(detected);
      }
      sendMessage({ text });
    },
    [sendMessage]
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      addProduct(product);
      sendMessage({ text: `Added "${product.name}" to my cart` });
    },
    [addProduct, sendMessage]
  );

  const lastAssistantMessage = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") return messages[i];
    }
    return null;
  }, [messages]);

  const currentQuickReplies = useMemo(() => {
    if (!lastAssistantMessage) return [];
    const textContent = lastAssistantMessage.parts
      .filter(
        (part): part is { type: "text"; text: string } => part.type === "text"
      )
      .map((part) => part.text)
      .join("");
    return parseAssistantMessage(textContent).quickReplies;
  }, [lastAssistantMessage]);

  return (
    <div className="h-full flex flex-col">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        cartCount={count}
        onCartClick={() => setCartOpen(true)}
      />

      <MessageList
        messages={messages}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        onQuickReply={handleSend}
      />

      {currentQuickReplies.length > 0 && !isLoading && (
        <QuickReplies options={currentQuickReplies} onSelect={handleSend} />
      )}

      <ChatInput
        onSend={handleSend}
        disabled={isLoading}
        placeholder={
          language === "si"
            ? "පණිවිඩයක් ටයිප් කරන්න..."
            : "Type a message..."
        }
      />

      <CartSummary open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
