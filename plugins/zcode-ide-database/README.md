# ZCode IDE Database

把 [dsh-ide-database](https://github.com/qwq1999/dsh-ide-database) 移植为 **ZCode 插件**：在 ZCode 中提供 JetBrains Database 风格的数据源工具窗，以及一组供 Agent 查询/操作数据库的 `db_*` MCP 工具。

支持 MySQL、MariaDB、PostgreSQL、SQLite、SQL Server、Oracle、达梦（DM）、OceanBase（MySQL / Oracle 两种模式）与 Redis，也可以配置任意自定义 JDBC 驱动。

## 功能

- **数据库扩展视图**：左侧导航「数据库」或右侧面板「新标签页 → 扩展 → 数据库」/ 命令面板「打开数据库」打开，也可以输入 `/database`。面板内部维护标签页：数据源树、每张表的数据网格、独立 SQL 查询控制台。
- **数据源树**：连接管理（新建、编辑、删除到回收站、恢复、彻底删除、排序）、预置驱动与自定义 JDBC 驱动、Java 运行环境检测与一键下载、表/视图/存储过程等对象浏览、离线结构缓存、表注释、对象过滤与虚拟滚动。
- **表数据网格**：排序、筛选、分页、列显示/排序/宽度、单元格完整值查看、DDL 查看、导出 CSV/JSON/SQL/Markdown、自动刷新、复制行/单元格。
- **查询控制台**：SQL 编辑与自动补全、多语句执行、分页结果、事务控制、执行计划、历史与收藏、导出、取消执行；Redis 连接提供键扫描、类型筛选、键值查看与原始命令执行（只读保护与写操作确认）。
- **Agent 工具（MCP stdio）**：16 个 `db_*` 工具（见下表）。默认只允许只读 SQL/Redis 命令；写操作需要在面板设置中开启 `allowAgentWrites`，只读连接永远拒绝写操作。

| 工具 | 用途 |
| --- | --- |
| `db_list_connections` | 列出已保存的连接、只读标记与驱动状态 |
| `db_create_connection` | 新建并保存连接（密码写入密钥存储） |
| `db_update_connection` | 修改连接字段或密码 |
| `db_delete_connection` | 移入回收站或彻底删除连接 |
| `db_refresh_connection` | 重新连接并刷新结构缓存 |
| `db_test_connection` | 测试连接配置是否可用 |
| `db_list_schemas` | 列出 schema / 数据库 |
| `db_list_objects` | 列出表、视图、存储过程等对象 |
| `db_describe_table` | 查看表/视图列与索引 |
| `db_get_ddl` | 读取或重建对象 DDL |
| `db_execute_sql` | 执行只读 SQL（开启写权限后可写） |
| `db_explain` | 查看 SQL 执行计划 |
| `db_redis_scan` | 扫描 Redis 键 |
| `db_redis_inspect` | 查看 Redis 键值和 TTL |
| `db_redis_command` | 执行 Redis 命令（只读保护） |
| `db_download_driver` | 下载 JDBC 驱动 jar |
- **Skill 与命令**：内置 `zcode-database` 技能和 `/database` 命令，教 Agent 正确使用上述工具。

## 安装（本地测试市场）

项目根目录的 `marketplace.json` 指向构建产物 `plugins/zcode-ide-database`。

1. 构建插件产物：

   ```bash
   npm install
   npm run build
   ```

2. 在 ZCode 打开 **插件市场 → 添加 → 添加插件市场**，粘贴项目根目录（`zcode-ide-database` 的绝对路径），添加后进入「个人 → zcode-ide-database-marketplace」安装 **ZCode IDE Database**。
   > 注意：添加到市场的是项目根目录（包含 `marketplace.json`），不是 `plugins/zcode-ide-database` 子目录。
3. 安装后重新加载扩展（命令中心「重新加载扩展」）或重启 ZCode，让扩展视图生效；然后新建一个任务试用：
   - 打开数据库面板：左侧导航「数据库」（或右侧面板新标签页菜单中的「数据库」），也可以按 `/database` 或命令面板「打开数据库」。
   - 让 Agent 试试：「列出数据库连接」或「查看这个库里有哪些表」。预期：Agent 调用 `db_list_connections`，有连接后调用 `db_list_schemas` / `db_list_objects`。

### 更新

修改源码后执行 `npm run build`，然后在 ZCode 的「插件市场 → 市场源」里刷新 `zcode-ide-database-marketplace`，再在插件详情点击更新/重新安装；使用 CLI 时等价于：

```bash
zcode plugins marketplace update zcode-ide-database-marketplace
zcode plugins install zcode-ide-database@zcode-ide-database-marketplace --scope user
```

安装后需要重新加载扩展或重启 ZCode 才能加载新的扩展视图脚本；MCP 工具在新建任务时会读取已安装的版本。

## 运行环境与依赖

- **JDBC 数据库**需要 Java 8+。面板「设置 → 运行环境」可以检测 Java 或下载 Eclipse Temurin JRE 到插件数据目录；也可以配置 `javaPath` 或 `JAVA_HOME`。
- **JDBC 驱动**首次使用时按需从 Maven Central（或设置里的阿里云镜像）下载到 `<插件数据目录>/drivers/`，并校验 `.sha1`。也可以在面板的驱动管理中提前下载。
- **Redis** 由插件内置的 `ioredis` 处理，不需要 Java。
- 扩展视图运行在 ZCode Desktop 的插件沙箱中，通过 `window.zcode` 调用扩展进程的视图工具；面板不直接访问网络或文件系统。插件扩展进程负责启动 Java 桥、下载驱动/JRE 与读写配置。

## 数据与文件

插件扩展进程和 MCP 子进程共享 ZCode 提供的插件数据目录（`ctx.extension.dataPath` / `${ZCODE_PLUGIN_DATA}`，通常位于 `~/.zcode/.../data/zcode-ide-database`）：

| 文件 | 内容 |
| --- | --- |
| `connections.json` | 连接、回收站、自定义驱动、设置、界面偏好（不含密码） |
| `secrets.json` | 连接密码（base64 存储，权限 0600，仅本机用户可读） |
| `structure.json` | 离线结构缓存（schema、对象、列/索引、DDL、Redis 键列表） |
| `drivers/` | 下载的 JDBC 驱动 jar |
| `jre/` | 通过面板下载的 Java 运行环境 |

扩展进程与 MCP 子进程各持有自己的 Java 桥/JDBC 会话；连接配置变更会在下次请求前按文件修改时间自动重载。界面偏好（列宽、隐藏列、历史、页大小等）保存在视图沙箱的 `localStorage`。

## 开发与验证

```bash
npm run typecheck   # 宿主/扩展/MCP 与客户端类型检查
npm test            # Vitest 单元测试（需先 build:host 生成 lib）
npm run build       # 生成 plugins/zcode-ide-database 插件产物
npm run build:bridge  # 可选：重新编译 Java 桥（需要 JDK）
```

插件产物位于 `plugins/zcode-ide-database/`：

- `.zcode-plugin/plugin.json`：ZCode 插件清单（扩展入口、视图、命令、槽位、MCP 服务）
- `.mcp.json`：`node ${ZCODE_PLUGIN_ROOT}/mcp-server.mjs` 的 stdio MCP 服务
- `extension-main.mjs`：扩展进程入口（注册 `database` 视图、视图工具 `api`、`open-database` 命令）
- `extension-view-database.js`：内联了客户端脚本的扩展视图 HTML
- `mcp-server.mjs`：Agent 工具 MCP stdio 服务
- `bridge/dsh-db-bridge.jar`：Java JDBC 桥（与上游 dsh-ide-database 兼容）

## 限制与说明

- 交互面板仅在 **ZCode Desktop 本地工作区**可用（与 ZCode 扩展视图的支持范围一致）；Web、手机远控和远程工作区不显示扩展视图。MCP 工具由 CLI 启动，在支持插件 MCP 的会话中可用。
- 本插件来自 [dsh-ide-database](https://github.com/qwq1999/dsh-ide-database)（MIT），保留其 MIT 许可证与 Java 桥接实现；ZCode 适配层（扩展入口、视图宿主、MCP stdio 服务、客户端传输与主题适配）为本项目新增。
- 面板中的 Java 桥与 MCP 子进程的 Java 桥是独立进程；同一数据源在两边各自维护连接，数据库侧的会话/事务互不影响。面板中的事务操作只作用于面板所属的桥进程。
- 写操作有明确保护：连接级只读标记不可在创建后修改；Agent 写操作默认关闭；Redis 的危险命令（FLUSHDB/FLUSHALL/SHUTDOWN 等）始终拒绝。
- 请勿在日志、截图中泄露连接字符串或密码；插件不会把密码写入 `connections.json`。
