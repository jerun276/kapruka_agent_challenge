import {
  streamText,
  stepCountIs,
  convertToModelMessages,
  type UIMessage,
} from "ai";
import { getModel } from "@/lib/ai/provider";
import { getSystemPrompt } from "@/lib/ai/system-prompt";
import { kapruTools } from "@/lib/ai/tools";
import type { Language } from "@/lib/types";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages, language = "en" } = (await req.json()) as {
    messages: UIMessage[];
    language?: Language;
  };

  const model = getModel();
  const systemPrompt = getSystemPrompt(language);

  const result = streamText({
    model,
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    tools: kapruTools,
    stopWhen: stepCountIs(5),
  });

  return result.toUIMessageStreamResponse();
}
