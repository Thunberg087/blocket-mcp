/**
 * Smoke test: list tools, search, optionally fetch one ad.
 * Run: npm run smoke-test
 */

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

async function main(): Promise<void> {
  const transport = new StdioClientTransport({
    command: 'npx',
    args: ['tsx', path.join(root, 'src/index.ts')],
    cwd: root,
  });

  const client = new Client({ name: 'blocket-mcp-smoke', version: '0.1.0' });
  await client.connect(transport);

  const { tools } = await client.listTools();
  console.log(`Tools (${tools.length}):`, tools.map((t) => t.name).join(', '));
  if (tools.length !== 6) {
    throw new Error(`Expected 6 tools, got ${tools.length}`);
  }

  const searchResult = await client.callTool({
    name: 'search',
    arguments: { query: 'iPhone 15', sort_order: 'PRICE_ASC', page: 1 },
  });

  if (searchResult.isError) {
    throw new Error(`search failed: ${JSON.stringify(searchResult.content)}`);
  }

  const text =
    Array.isArray(searchResult.content) &&
    searchResult.content[0] &&
    typeof searchResult.content[0] === 'object' &&
    'text' in searchResult.content[0]
      ? String((searchResult.content[0] as { text: string }).text)
      : '';

  const data = JSON.parse(text) as { docs?: Array<{ id?: number; ad_id?: number | string }> };
  const docs = data.docs ?? [];
  console.log(`search returned ${docs.length} docs`);

  if (docs.length > 0) {
    const first = docs[0];
    const id = Number(first.id ?? first.ad_id);
    if (!Number.isNaN(id)) {
      const adResult = await client.callTool({
        name: 'get_ad',
        arguments: { id, type: 'recommerce' },
      });
      console.log(
        `get_ad(${id}):`,
        adResult.isError ? 'error (may be ok if id format differs)' : 'ok',
      );
    }
  }

  const options = await client.callTool({
    name: 'list_filter_options',
    arguments: { group: 'locations' },
  });
  if (options.isError) {
    throw new Error('list_filter_options failed');
  }
  console.log('list_filter_options(locations): ok');

  console.log('Smoke test passed');
  await client.close();
  process.exit(0);
}

main().catch((err) => {
  console.error('Smoke test failed:', err);
  process.exit(1);
});
