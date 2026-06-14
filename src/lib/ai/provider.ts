import { anthropic } from "@ai-sdk/anthropic";
import { openai } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";

export type ProviderName = "claude" | "openai";

export function getModel(provider?: ProviderName): LanguageModel {
  const name = provider || (process.env.AI_PROVIDER as ProviderName) || "claude";

  switch (name) {
    case "claude":
      return anthropic("claude-sonnet-4-20250514");
    case "openai":
      return openai("gpt-4o");
    default:
      return anthropic("claude-sonnet-4-20250514");
  }
}
