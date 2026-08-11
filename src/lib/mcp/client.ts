import { Client } from "@modelcontextprotocol/sdk/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

let mcpClient: Client | null = null;

async function createClient(): Promise<Client> {
  const endpoint = process.env.MCP_ENDPOINT || "https://mcp.kapruka.com/mcp";

  const client = new Client({
    name: "kapru-agent",
    version: "1.0.0",
  });

  const transport = new StreamableHTTPClientTransport(new URL(endpoint));
  await client.connect(transport);

  return client;
}

async function getClient(): Promise<Client> {
  if (mcpClient) return mcpClient;
  mcpClient = await createClient();
  return mcpClient;
}

export async function callMCPTool(
  toolName: string,
  args: Record<string, unknown>
): Promise<unknown> {
  const wrappedArgs = { params: args };
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const client = await getClient();
      const result = await client.callTool({ name: toolName, arguments: wrappedArgs });
      return result.content;
    } catch (error) {
      mcpClient = null;

      const message = error instanceof Error ? error.message : String(error);
      const isRateLimit = message.includes("429") || message.toLowerCase().includes("rate");

      if (isRateLimit && attempt < maxRetries) {
        const delay = (attempt + 1) * 2000;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      if (attempt < maxRetries) {
        continue;
      }

      return [{ type: "text", text: `Tool call failed: ${message}. The Kapruka service may be temporarily unavailable.` }];
    }
  }
}

export async function listMCPTools() {
  try {
    const client = await getClient();
    const tools = await client.listTools();
    return tools.tools;
  } catch (error) {
    mcpClient = null;
    return [];
  }
}
