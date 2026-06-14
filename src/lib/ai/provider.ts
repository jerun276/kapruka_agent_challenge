import { anthropic } from "@ai-sdk/anthropic";
import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import type { LanguageModel } from "ai";

export type ProviderName = "claude" | "openai" | "gemini";

export function getModel(provider?: ProviderName): LanguageModel {
  const name = provider || (process.env.AI_PROVIDER as ProviderName) || "claude";

  switch (name) {
    case "claude":
      return anthropic("claude-sonnet-4-20250514");
    case "openai":
      return openai("gpt-4o");
    case "gemini":
      return google("gemini-2.5-flash");
    default:
      return anthropic("claude-sonnet-4-20250514");
  }
}
