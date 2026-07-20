#!/usr/bin/env node
/**
 * Blocket MCP Server
 * Wraps https://blocket-api.se/v1/ for searching Swedish classifieds.
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { toolDefinitions } from './tools/definitions.js';
import { handleToolCall } from './tools/handlers.js';

const server = new Server(
  {
    name: 'blocket-mcp',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  },
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: toolDefinitions };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  console.error(`[MCP] Tool call: ${name}`);

  const result = await handleToolCall(name, (args ?? {}) as Record<string, unknown>);
  return {
    content: result.content,
    isError: result.isError,
  };
});

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Blocket MCP Server started (stdio)');
  console.error(
    'Tools: search, search_cars, search_boats, search_motorcycles, get_ad, list_filter_options',
  );
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
