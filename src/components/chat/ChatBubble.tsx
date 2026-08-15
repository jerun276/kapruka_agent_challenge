"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface ChatBubbleProps {
  content: string;
  children?: React.ReactNode;
}

function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];

  function flushList() {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="list-disc pl-4 my-1 space-y-1">
          {listItems}
        </ul>
      );
      listItems = [];
    }
  }

  function formatInline(line: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    const regex = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index));
      }
      if (match[1]) {
        parts.push(<strong key={match.index} className="font-semibold">{match[1]}</strong>);
      } else if (match[2]) {
        parts.push(<em key={match.index}>{match[2]}</em>);
      } else if (match[3]) {
        parts.push(<code key={match.index} className="bg-surface px-1 rounded text-xs">{match[3]}</code>);
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex));
    }
    return parts.length > 0 ? parts : [line];
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const bulletMatch = line.match(/^[\s]*[*\-•]\s+(.+)/);

    if (bulletMatch) {
      listItems.push(
        <li key={`li-${i}`}>{formatInline(bulletMatch[1])}</li>
      );
    } else {
      flushList();
      if (line.trim() === "") {
        elements.push(<div key={`br-${i}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${i}`} className="leading-relaxed">{formatInline(line)}</p>
        );
      }
    }
  }
  flushList();

  return elements;
}

export function ChatBubble({ content, children }: ChatBubbleProps) {
  const rendered = useMemo(() => renderMarkdown(content), [content]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex gap-3 max-w-[85%]"
    >
      <img
        src="/favicon-96x96.png"
        alt="Kapru"
        className="w-8 h-8 rounded-full shrink-0"
      />
      <div className="neu-card px-4 py-3 text-sm text-ink min-w-0 overflow-hidden">
        {rendered}
        {children}
      </div>
    </motion.div>
  );
}
