<div align="center">

# ZCode IDE Database

**在 ZCode 里像 JetBrains Database 一样浏览、查询和管理数据源。**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![ZCode Plugin](https://img.shields.io/badge/ZCode-Plugin-2563eb?style=flat-square)](https://github.com/onethefish/zcode-ide-database)

给 [ZCode](https://zcode.z.ai) 桌面版用的数据库插件：把数据源树、表数据网格、SQL 查询控制台和一组数据库 Agent 工具放进 ZCode。

简体中文

</div>

## 快速开始

### 你需要准备什么

- **ZCode 桌面版**：需要支持扩展视图的较新版本（扩展插件 API 1.4.0 及以上）。
- **数据库**：MySQL、MariaDB、PostgreSQL、SQLite、SQL Server、Oracle、达梦（DM）、OceanBase（MySQL / Oracle 模式）或 Redis；也可以配置任意自定义 JDBC 驱动。
- **Java**：只有 JDBC 数据库需要 Java 8+。没有安装也没关系，可以在面板「设置 → 运行环境」中一键下载 Java 运行环境。
- **不需要单独安装 Python 或 Node.js**：面板服务、MCP 工具服务和 Java 桥都由 ZCode 提供的插件运行环境启动。
- **网络**：首次下载 JDBC 驱动和 Java 运行环境需要联网；如果 ZCode 设置页配置了系统代理，插件会自动跟随。

### 安装方法

#### 方法一：在 ZCode 插件市场安装（推荐）

1. 打开 ZCode 的 **插件市场 / Plugin Marketplace**。
2. 点击 **添加 / Add → 添加插件市场 / Add Plugin Marketplace**。
3. 粘贴本仓库地址：

   ```text
   https://github.com/onethefish/zcode-ide-database
   ```

4. 点击 **添加 / Add**，添加成功后打开 **个人 / Personal**。
5. 找到 **zcode-ide-database-marketplace** 市场中的 **ZCode IDE Database**（中文显示为「ZCode 数据库」）。
6. 点击 **安装 / Install**。
7. **重新加载扩展**（命令中心搜索「重新加载扩展」）或完全退出并重新打开 ZCode，让数据库扩展视图生效。
8. 打开 **设置 → 插件 / Settings → Plugins**，确认 **ZCode IDE Database** 已启用且没有诊断错误。

> 如果当前网络无法直接访问 GitHub，可以先克隆或下载本仓库，然后使用下面「添加本地目录」的方法。

#### 方法二：添加本地目录

1. 克隆本仓库或下载 ZIP 并解压：

   ```bash
   git clone https://github.com/onethefish/zcode-ide-database.git
   ```

2. 打开 ZCode 的 **插件市场 → 添加 → 添加插件市场**。
3. 粘贴 `zcode-ide-database` **项目根目录**的绝对路径（包含 `marketplace.json` 的那一层，不要选 `plugins/zcode-ide-database` 子目录），点击添加。
4. 进入 **个人 → zcode-ide-database-marketplace**，找到 **ZCode IDE Database** 并点击 **安装**。
5. 重新加载扩展或重新打开 ZCode。

仓库已经包含可直接使用的插件产物 `plugins/zcode-ide-database/`，普通安装不需要先执行 `npm install` 或 `npm run build`。

#### 方法三：命令行安装（可选）

已经安装 `zcode` 命令行工具的用户可以执行：

```bash
zcode plugins marketplace add https://github.com/onethefish/zcode-ide-database --scope user
zcode plugins install zcode-ide-database@zcode-ide-database-marketplace --scope user
```

安装后重新加载扩展或重启 ZCode。

### 确认安装成功

- 左侧主导航出现 **数据库**，点击后在右侧面板打开数据库视图。
- 也可以从右侧面板 **新标签页 → 扩展 → 数据库** 打开，或在命令面板执行 **打开数据库**。
- 在对话里输入 `/database`，或新建任务发送「列出数据库连接」，Agent 应调用 `db_list_connections` 返回已保存的连接（首次为空）。
- 在 **设置 → 插件** 中可以看到 ZCode IDE Database 已启用；Agent 可使用 `zcode-database` 技能。
- 若插件列表提示版本不兼容，请先把 ZCode 更新到支持扩展插件 API 1.4.0 及以上的版本，再重新加载扩展或重启。

## 第一次使用

1. **新建连接**：打开数据库面板，点击工具栏 **新增**，选择数据库类型（MySQL、MariaDB、PostgreSQL、SQLite、SQL Server、Oracle、达梦、OceanBase、Redis），填写连接信息。
   - SQLite 只需要填写数据库文件路径（文件不存在时会新建空库）。
   - 密码保存在插件本地密钥存储中，不会写入 `connections.json`，也不会在 Agent 工具结果中回显。
2. **准备 Java 与驱动（仅 JDBC 数据库）**：
   - 插件会优先检索本机驱动：默认自动探测本地 Maven 仓库（`~/.m2/settings.xml` 的 `<localRepository>`，否则 `~/.m2/repository`）和 Gradle 模块缓存（`~/.gradle/caches/modules-2/files-2.1`），命中目标 Maven 坐标时直接复制到插件数据目录，无需联网。也可以在工具栏 **设置 → 查询与安全** 中填写自定义本地 Maven 仓库路径，或关闭「自动从本地 Maven / Gradle 仓库检索驱动」。
   - 没有本地缓存时，驱动会从 Maven Central（或设置里的阿里云镜像）下载到插件数据目录，并校验 `.sha1`。也可以在 **设置 → 预置驱动** 点击 **检索本地仓库** 手动扫描并导入。
   - 如果提示没有 Java，打开工具栏 **设置 → 运行环境**，可以查看已检测到的 Java，或点击 **下载 Java** 把 Eclipse Temurin JRE 下载到插件数据目录；也可以手动填写 Java 可执行文件路径。
   - Redis 连接不需要 Java 和 JDBC 驱动。
3. **连接并浏览**：点击数据源连接；展开 schema、表、视图等对象。单击对象查看列和索引，双击表打开数据网格；可以排序、筛选、分页、复制单元格、导出 CSV / JSON / SQL / Markdown、查看 DDL。
4. **执行 SQL**：在工具栏打开 **查询控制台**，选择连接和 schema 后输入 SQL。支持自动补全、多语句执行、分页结果、事务控制、执行计划、历史记录与收藏、导出以及取消执行。
5. **使用 Redis**：打开 Redis 连接后可以按模式扫描键、按类型筛选、查看键值和 TTL，也可以在命令框中执行原始 Redis 命令。
6. **让 Agent 操作数据库**：直接描述任务即可，Agent 会通过 `db_*` 工具复用面板中保存的连接。默认只允许只读 SQL 和只读 Redis 命令；需要写操作时，先在面板 **设置** 中开启 `allowAgentWrites`，并且连接不能被标记为只读。

## 功能一览

| 功能 | 说明 |
| --- | --- |
| 数据源树 | 管理连接（新建、编辑、删除到回收站、恢复、彻底删除、排序），浏览 schema、表、视图、存储过程、函数、序列和触发器，显示表注释，支持离线结构缓存和对象过滤 |
| 连接与驱动 | 预置常见数据库与自定义 JDBC 驱动，配置连接参数、只读标记与额外 JDBC 属性；查看 Java 环境与驱动状态，自动检索本地 Maven 仓库 / Gradle 缓存或按需在线下载驱动 |
| 表数据网格 | 排序、筛选、分页、列显示/隐藏/排序/宽度调整、单元格完整值查看、DDL 查看、复制行/单元格、自动刷新、导出 |
| SQL 查询控制台 | SQL 编辑与自动补全、多语句执行、分页结果、执行计划、事务、历史与收藏、导出、取消执行 |
| Redis | 键扫描、类型过滤、键值查看（string/hash/list/set/zset/stream）、TTL、原始命令与只读保护 |
| Agent 工具 | 17 个 `db_*` MCP 工具，支持连接管理、结构浏览、SQL 查询、执行计划、驱动检索与 Redis 操作 |
| 技能与命令 | 内置 `zcode-database` 技能和 `/database` 命令，帮助 Agent 选择正确的数据库工具 |
| 界面 | 跟随 ZCode 浅色/深色主题和界面语言；单个数据库视图内可同时打开多个表标签和查询控制台标签 |

## Agent 工具

本插件向 Agent 提供以下 **Agent 工具（MCP）**：17 个 `db_*` 工具，与数据库面板共享连接配置：

| 工具 | 用途 |
| --- | --- |
| `db_list_connections` | 列出已保存的连接、只读标记与驱动状态 |
| `db_create_connection` | 新建并保存连接（密码写入密钥存储，不在结果中回显） |
| `db_update_connection` | 修改连接字段或密码 |
| `db_delete_connection` | 把连接移入回收站，或传入 `permanent: true` 彻底删除 |
| `db_refresh_connection` | 重新连接并刷新结构缓存 |
| `db_test_connection` | 测试连接配置是否可用 |
| `db_list_schemas` | 列出 schema / 数据库 |
| `db_list_objects` | 列出表、视图、存储过程等对象 |
| `db_describe_table` | 查看表/视图的列、索引和注释 |
| `db_get_ddl` | 读取或重建对象 DDL |
| `db_execute_sql` | 执行只读 SQL；开启 `allowAgentWrites` 后可执行写语句 |
| `db_explain` | 查看 SQL 执行计划 |
| `db_redis_scan` | 扫描 Redis 键 |
| `db_redis_inspect` | 查看 Redis 键的值、类型和 TTL |
| `db_redis_command` | 执行 Redis 命令（受只读保护限制） |
| `db_download_driver` | 准备指定数据库的 JDBC 驱动 jar：先检索本地 Maven / Gradle 缓存，命中则导入，否则在线下载 |
| `db_search_local_drivers` | 检索本地 Maven 仓库与 Gradle 缓存中的驱动 jar（可传驱动 id、Maven 坐标，或 `import: true` 直接导入） |

使用方式：

- 在任务里直接说「列出数据库连接」「查看 `shop` 库有哪些表」「查询订单表最近 10 条数据」，Agent 会自行调用对应工具。
- 也可以输入 `/database` 命令让 Agent 按数据库任务流程处理。
- 工具默认拒绝 SQL 写语句和 Redis 写命令；需要在面板 **设置** 里开启 `allowAgentWrites`，且只读连接永远拒绝写操作。`FLUSHDB`、`FLUSHALL`、`SHUTDOWN` 等危险 Redis 命令始终拒绝。

## 数据、网络与隐私

- **本地数据目录**：插件使用 ZCode 分配的插件数据目录保存文件（面板状态栏/设置里显示 `connections.json` 的实际路径）：

  | 文件 | 内容 |
  | --- | --- |
  | `connections.json` | 连接、回收站、自定义驱动、设置和界面偏好（不包含密码） |
  | `secrets.json` | 连接密码（base64 存储，权限 `0600`） |
  | `structure.json` | 离线结构缓存（schema、对象、列/索引、DDL、Redis 键列表） |
  | `drivers/` | 下载的 JDBC 驱动 jar |
  | `jre/` | 通过面板下载的 Java 运行环境 |

- **网络连接**：
  - 数据库连接由本机 Java 桥或 Redis 客户端直接连到你配置的数据库地址。
  - 驱动检索只读访问本机 Maven 仓库（默认 `~/.m2`）与 Gradle 缓存（默认 `~/.gradle/caches`），只复制命中坐标的 jar 到插件数据目录，不会修改或删除仓库内容，也不会上传路径信息。
  - 驱动下载只访问 Maven Central 或阿里云 Maven 镜像。
  - Java 运行环境下载只访问清华 TUNA 镜像或 Adoptium 官方接口。
  - Agent 工具查询和面板操作不会上传用量、数据或连接信息；插件没有内置遥测或账号服务。
- **凭据**：连接密码只保存在本机 `secrets.json`（或你设置的环境变量），不会写入配置文件或日志；保存密码时只显示是否已有密码，不回显明文。
- **本地偏好**：列宽、隐藏列、历史记录、页大小等界面偏好保存在 ZCode 插件沙箱的 `localStorage` 中。
- **多进程说明**：数据库面板（扩展进程）和每个 MCP 工具进程各自维护自己的 Java 桥和数据库会话；它们共享连接配置和密钥，并在每次请求前检查配置文件是否被另一方更新。面板里开启的事务只作用于面板自己的会话。

## 常见问题

**插件市场里添加后找不到插件，或安装失败？**
确认粘贴的是仓库地址 `https://github.com/onethefish/zcode-ide-database`；如果使用本地目录，确认选中的是包含 `marketplace.json` 的项目根目录，而不是 `plugins/zcode-ide-database` 子目录。添加后刷新市场，再进入「个人」安装；如果提示不兼容，请先更新 ZCode。

**安装后左侧没有「数据库」，或点击后打不开？**
先执行 **重新加载扩展**，或完全退出并重新打开 ZCode。数据库面板是 ZCode 扩展视图，仅在 **ZCode 桌面版本地工作区** 中显示；Web、手机远控和远程工作区不显示扩展视图，但 MCP 工具仍可在 CLI 会话中使用。

**连接时提示没有 Java / 找不到 Java？**
JDBC 连接需要 Java 8+。打开面板工具栏 **设置 → 运行环境**，点击 **下载 Java**（安装到插件数据目录），或在「Java 可执行文件」中填写已有的 `java` 路径。插件也会检查 `JAVA_HOME`、`PATH` 以及常见 JDK 目录；如果 ZCode 的受限运行环境没有传入某个自建 JDK 路径，请直接在面板设置里指定。

**驱动下载失败？**
先确认 **设置 → 预置驱动 → 检索本地仓库** 是否能从本机 Maven / Gradle 缓存找到所需驱动；若仍需要在线下载，检查网络或 ZCode 设置中的 HTTP 代理，并在面板 **设置 → 查询与安全 → Maven 镜像** 中切换为阿里云镜像后重试。企业内网无法访问外网时，可以在 **本地 Maven 仓库** 里填写已准备好的本地仓库目录，或手动准备对应 JDBC 驱动 jar 后通过自定义驱动配置使用。

**Agent 为什么没有调用数据库工具？**
安装或更新插件后，请 **新建一个任务**（旧任务可能保留旧的工具目录），并确认插件在「设置 → 插件」中已启用。也可以先在任务里明确说「调用数据库工具列出数据库连接」。如果工具列表为空，检查 ZCode 的 MCP 状态并重新加载扩展。

**面板里保存的连接，Agent 看不到？**
两者共享同一个插件数据目录，配置会在下一次请求前自动重载。如果刚在面板修改完连接，重新让 Agent 执行一次即可；如果需要确认，可让 Agent 调用 `db_list_connections` 查看当前连接列表。若仍然看不到，检查是否有多个 ZCode 配置目录/工作区使用了不同的插件数据目录。

**如何彻底删除连接数据？**
在面板中删除连接会先移入回收站，清空回收站或传入 `permanent: true` 才会删除密码与结构缓存。卸载插件后，已有的插件数据目录不会自动删除；如需清除全部本地数据，可手动删除数据目录中的 `connections.json`、`secrets.json`、`structure.json`、`drivers/`、`jre/`。

## 更新与卸载

### 更新插件

1. 在 ZCode **插件市场 → 市场源** 中刷新 `zcode-ide-database-marketplace`。
2. 回到 **个人 → zcode-ide-database-marketplace → ZCode IDE Database**，点击 **更新 / Update**（或重新安装）。
3. 重新加载扩展或重启 ZCode，使新的扩展视图脚本生效。

使用命令行时等价于：

```bash
zcode plugins marketplace update zcode-ide-database-marketplace
zcode plugins install zcode-ide-database@zcode-ide-database-marketplace --scope user
```

### 卸载插件

1. 打开 **设置 → 插件**，找到 **ZCode IDE Database** 并卸载（或禁用）。
2. 重新加载扩展或重启 ZCode。
3. 如需同时删除保存的连接和驱动/Java 缓存，按需清理插件数据目录（卸载插件不会自动删除个人数据）。

## 平台与使用边界

- **桌面本地工作区**：数据库面板作为扩展视图运行在 ZCode Desktop 的插件沙箱中，仅桌面本地工作区支持。
- **Web / 手机远控 / 远程工作区**：不显示扩展视图；Agent 的 `db_*` 工具由 CLI 启动的 MCP 服务提供，在支持插件 MCP 的会话中可用。
- **权限保护**：只读连接在创建后不能改为可写；Agent 写操作默认关闭；写操作和危险 Redis 命令有明确拒绝规则。
- **驱动与 Java**：支持的数据库类型由驱动 jar 与 Java 运行环境决定；某些数据库（如 Oracle、SQL Server、达梦、OceanBase）可能需要额外的 JDBC 参数或许可配置，请在连接参数中填写。

## 开源许可

本项目以 [MIT License](LICENSE) 开源。

ZCode 名称、商标及资源归各自权利人所有；本插件为非官方社区插件，按「现状」提供，不承诺兼容未来所有 ZCode 版本。
