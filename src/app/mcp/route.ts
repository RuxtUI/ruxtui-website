import { createMcpHandler } from '@modelcontextprotocol/server';

import { createServer } from '@/lib/mcp';

const handler = createMcpHandler(createServer, { responseMode: 'json', maxSubscriptions: 0 });

const serve = (request: Request) => handler.fetch(request);

export { serve as DELETE, serve as GET, serve as POST };
