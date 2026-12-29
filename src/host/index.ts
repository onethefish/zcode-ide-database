/**
 * Host core exports shared by the ZCode extension process and the MCP stdio
 * server. The DSH-specific Cordis entry lives only in the original project; on
 * ZCode the entry points are `src/extension/main.ts` and `src/mcp/main.ts`.
 */
export { DatabaseRuntime, invokeRoute } from './runtime.js'
