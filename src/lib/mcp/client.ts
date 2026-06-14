import { Client } from "@modelcontextprotocol/sdk/client";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

let mcpClient: Client | null = null;

async function getClient(): Promise<Client> {
  if (mcpClient) return mcpClient;

  const endpoint = process.env.MCP_ENDPOINT || "https://mcp.kapruka.com/mcp";

  mcpClient = new Client({
    name: "kapru-agent",
    version: "1.0.0",
  });

  const transport = new StreamableHTTPClientTransport(new URL(endpoint));
  await mcpClient.connect(transport);

  return mcpClient;
}

export async function callMCPTool(
  toolName: string,
  args: Record<string, unknown>
): Promise<unknown> {
  const client = await getClient();
  const result = await client.callTool({ name: toolName, arguments: args });
  return result.content;
}

export async function listMCPTools() {
  const client = await getClient();
  const tools = await client.listTools();
  return tools.tools;
}
