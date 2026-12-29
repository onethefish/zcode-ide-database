---
description: 查看或操作已配置的数据库连接（数据源、表结构、SQL、Redis）
argument-hint: [连接名或要执行的查询]
---
使用本插件提供的 `db_*` MCP 工具完成数据库相关任务。先调用 `db_list_connections` 查看已保存的连接；没有连接时用 `db_create_connection` 创建（密码只写入插件密钥存储，不要在回复中回显）。

常用工具：
- `db_list_connections` / `db_test_connection` / `db_refresh_connection`：查看、验证和刷新连接。
- `db_list_schemas` / `db_list_objects` / `db_describe_table` / `db_get_ddl`：浏览结构和定义。
- `db_execute_sql` / `db_explain`：执行只读 SQL 或查看执行计划；写语句需要先在数据库面板设置中开启 `allowAgentWrites`，只读连接永远拒绝写操作。
- `db_redis_scan` / `db_redis_inspect` / `db_redis_command`：浏览和操作 Redis。
- `db_search_local_drivers` / `db_download_driver`：检索本地 Maven / Gradle 仓库中的 JDBC 驱动（可 `import: true` 直接导入），未命中时再下载；连接前需要 Java 8+，面板设置里可一键下载 Java 运行环境。

需要可视化连接管理、表数据网格或查询控制台时，提示用户在 ZCode 左侧导航「数据库」或右侧面板「新标签页 → 扩展 → 数据库」打开面板。

用户附加要求：$ARGUMENTS
