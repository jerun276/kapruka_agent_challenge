import { anthropic } from "@ai-sdk/anthropic";
import { createOpenAI, openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import type { LanguageModel } from "ai";

const deepseek = createOpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export type ProviderName = "claude" | "openai" | "gemini" | "deepseek";

export function getModel(provider?: ProviderName): LanguageModel {
  const name = provider || (process.env.AI_PROVIDER as ProviderName) || "claude";

  switch (name) {
    case "claude":
      return anthropic("claude-sonnet-4-20250514");
    case "openai":
      return openai("gpt-4o");
    case "gemini":
      return google("gemini-flash-lite-latest");
    case "deepseek":
      return deepseek("deepseek-chat");
    default:
      return anthropic("claude-sonnet-4-20250514");
  }
}
