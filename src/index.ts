/**
 * Host core entry. ZCode loads `src/extension/main.ts` as the extension process
 * entry and `src/mcp/main.ts` as the stdio MCP server; this file remains the
 * shared host-core re-export used by tests and tools.
 */
export { DatabaseRuntime, invokeRoute } from './host/runtime.js'
export { createDatabaseTools } from './host/tools.js'
