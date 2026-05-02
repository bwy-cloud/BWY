# e爱通 Agent 驱动 MVP 包（UniApp + UniCloud）

这是一个可直接导入 HBuilderX 的 MVP 示例工程，覆盖：用户登录、预约登记、预约记录、信息查询、消息中心、扫码签到、后台审核与统一云函数 action 路由。

## 目录

- `pages/`：小程序端页面
- `common/api.js`：前端统一接口封装
- `uniCloud-aliyun/cloudfunctions/admin-center/`：统一云函数入口
- `uniCloud-aliyun/database/`：数据库初始化说明与 schema
- `admin-dashboard/`：简易后台管理 HTML 原型
- `agent-prompts/`：多 Agent 协作提示词

## 快速运行

1. 使用 HBuilderX 新建或导入 UniApp 项目。
2. 将本包内容复制到项目根目录。
3. 关联 UniCloud 云服务空间。
4. 上传并运行 `uniCloud-aliyun/cloudfunctions/admin-center` 云函数。
5. 按 `uniCloud-aliyun/database/db_init.json` 创建集合：
   - `donation_users`
   - `donation_bookings`
   - `donation_messages`
   - `donation_checkins`
6. 运行到微信开发者工具或浏览器。

## MVP 业务闭环

用户登录 → 提交预约 → 查询预约记录 → 后台审核 → 用户收到消息 → 扫码签到 → 形成服务记录。

## 说明

本 MVP 强调“前端调用函数名、后台 action、数据库字段”的一致性，方便后续交给 Trae / Cursor 扩展。
