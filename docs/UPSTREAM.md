# Upstream

This plugin is a ZCode port of [dsh-ide-database](https://github.com/qwq1999/dsh-ide-database) (MIT License, Copyright (c) 2026 qwq1999).

- HTTP route logic, services, shared helpers, React panel, tests and the Java JDBC bridge (`bridge/dsh-db-bridge.jar` and `bridge/src`) originate from the upstream project.
- ZCode adaptation adds `.zcode-plugin/plugin.json`, `.mcp.json`, the extension process entry (`src/extension/main.ts`), the MCP stdio server (`src/mcp/main.ts`), the in-process API adapter (`src/host/runtime.ts`), the ZCode view shell/client transport (`src/client/zcode-main.tsx`, `zcode-root.tsx`, `zcode-host.ts`, `zcode-shell-styles.ts`), ZCode data-directory resolution, cross-process config reload, and ZCode-specific tests.
- The upstream `LICENSE` is retained at the project root.
