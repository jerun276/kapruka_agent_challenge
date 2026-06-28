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
  try {
    const client = await getClient();
    const result = await client.callTool({ name: toolName, arguments: wrappedArgs });
    return result.content;
  } catch (error) {
    mcpClient = null;
    try {
      const client = await getClient();
      const result = await client.callTool({ name: toolName, arguments: wrappedArgs });
      return result.content;
    } catch (retryError) {
      mcpClient = null;
      const message = retryError instanceof Error ? retryError.message : "Unknown MCP error";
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
