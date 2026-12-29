---
name: zcode-database
description: 使用 ZCode 数据库插件查询和操作已保存的数据库连接（MySQL、MariaDB、PostgreSQL、SQLite、SQL Server、Oracle、达梦、OceanBase、Redis）。用户询问数据库连接、表结构、DDL、执行计划、SQL 查询、Redis 键值或需要修改数据库时使用。
when_to_use: 用户想浏览数据库、查看表/视图结构、执行 SQL、解释执行计划、操作 Redis，或管理数据库连接与驱动时
license: MIT
---
本插件提供一组 `db_*` MCP 工具，与 ZCode 中的「数据库」面板共享连接配置（`${ZCODE_PLUGIN_DATA}/connections.json` 与密钥存储）。

工作方式：
1. 先调用 `db_list_connections` 查看连接（`connection` 参数可传连接 id 或名称）。首次使用、需要新建连接时调用 `db_create_connection`，密码不会回显，也不要向用户索要后明文重复。
2. 浏览元数据：`db_list_schemas` → `db_list_objects` → `db_describe_table` / `db_get_ddl`。
3. 查询数据：`db_execute_sql` 默认只允许只读语句；需要写操作时先在数据库面板设置里开启 `allowAgentWrites`，只读连接永远拒绝写操作。修改前先用只读查询确认影响范围。
4. Redis：`db_redis_scan`、`db_redis_inspect`、`db_redis_command`；写命令同样需要 `allowAgentWrites` 且不能是只读连接。
5. JDBC 连接需要 Java 8+ 与对应驱动 jar：可先用 `db_search_local_drivers` 检索本机 Maven 仓库（`~/.m2`，可配置）与 Gradle 缓存，传 `import: true` 可直接导入；`db_download_driver` 也会自动优先检索本地仓库，未命中再在线下载。缺少 Java 可让用户在面板设置中下载运行环境。

可视化面板：ZCode 左侧导航「数据库」，或右侧面板「新标签页 → 扩展 → 数据库」/ 命令面板「打开数据库」。面板支持连接管理、数据树、表数据网格和查询控制台（含补全、事务、导出）。
