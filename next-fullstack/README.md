## Inventory Management System

基于 Next.js App Router 和 Prisma 的全栈库存管理系统，每个用户拥有独立的产品数据，可以通过可视化面板快速了解库存概况、产品数量与价值，并对产品进行增删查改（目前 UI 以增加与删除为主）。

> 本项目参考自 YouTube 创作者 [PedroTech 的教学视频](https://www.youtube.com/watch?v=L5CsIkO5xv4)，并在此基础上进行学习与扩展。

---

## 功能特性

- 用户认证
	- 使用 [Stack](https://stack-auth.com/) 完成登录 / 登出流程
	- 未登录用户访问受保护路由会被重定向到 `/sign-in`

- 仪表盘 Dashboard（`/main/dashboard`）
	- 总产品数量、库存总价值、低库存产品数量等关键指标
	- 最近 12 周新增产品趋势图表（使用 Recharts）
	- 最近添加产品的库存状态（正常 / 低库存 / 缺货）

- 库存列表 Inventory（`/main/inventory`）
	- 按名称搜索产品（不区分大小写）
	- 分页展示（默认每页 5 条）
	- 查看名称、SKU、单价、数量、低库存阈值
	- 支持删除产品（服务端 Action，带用户权限校验）

- 添加产品 Add Product（`/main/add-product`）
	- 通过表单创建新产品，字段包括：名称、数量、价格、SKU（可选）、低库存提醒阈值（可选）
	- 使用 Zod 做服务端字段校验
	- 创建成功后自动跳转回 `/main/inventory`

- 布局与导航
	- 左侧固定侧边栏，集成 Stack 的 `UserButton` 用户信息
	- 主区域展示不同业务页面：Dashboard / Inventory / Add Product / Settings

---

## 技术栈

- 前端框架：Next.js 16（App Router）
- 语言：TypeScript + React 18
- UI & 样式：Tailwind CSS v4
- 图表：Recharts
- 图标：lucide-react
- 认证：`@stackframe/stack`（Stack Auth）
- 数据库访问层：Prisma ORM
- 数据库：PostgreSQL（`DATABASE_URL` 连接）

---

## 数据模型

使用 Prisma 定义 `Product` 模型（`prisma/schema.prisma`）：

- `id`：主键（cuid）
- `userId`：所属用户（Stack 用户 ID）
- `name`：产品名称
- `sku`：SKU，可选且唯一
- `price`：单价（Decimal，保留两位小数）
- `quantity`：库存数量（默认 0）
- `lowStockAt`：低库存提醒阈值，可选
- `createdAt` / `updatedAt`：创建与更新时间

所有查询和变更操作都会基于 `userId` 进行隔离，确保不同用户看不到彼此的数据。

---

## 快速开始

### 1. 环境准备

- Node.js（建议 18+）
- 包管理工具：npm / pnpm / yarn 均可
- 可用的 PostgreSQL 数据库实例

### 2. 安装依赖

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

### 3. 配置环境变量

在项目根目录创建 `.env` 文件，至少需要：

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DB_NAME?schema=public"
```

Stack Auth 相关的配置请参考官方文档，根据你的 Stack 项目设置对应的 `STACK_...` 环境变量。
执行npm命令后访问https://app.stack-auth.com获取环境变量
 ![Stack Auth](image.png)
![Stack Auth](image-1.png)
```env
NEXT_PUBLIC_STACK_PROJECT_ID=*******-******-****-****-*******
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=******_***************
STACK_SECRET_SERVER_KEY=***_********************
```

### 4. 初始化数据库

执行 Prisma 迁移并（可选）插入种子数据：

```bash
npx prisma migrate dev

## or
npx prisma migrate dev --name init

# 如需种子数据（依赖 prisma/seed.ts）
npx prisma db seed
```

### 5. 启动开发服务器

```bash
npm run dev
```

在浏览器中打开：<http://localhost:3000>

---

## 主要页面说明

- 首页 `/`
	- 产品介绍型 Landing Page
	- 提供进入系统的“Sign In”按钮

- 登录页 `/sign-in`
	- 使用 Stack 的 `<SignIn />` 组件
	- 登录成功后跳转到 `/main/dashboard`

- 面板 `/main/dashboard`
	- 总览当前用户库存的关键指标与趋势图表

- 库存 `/main/inventory`
	- 搜索、分页浏览产品，并支持删除

- 添加产品 `/main/add-product`
	- 提交表单创建新产品

- 设置 `/main/settings`
	- 预留设置入口（可根据业务扩展）

---

## 截图预览

> 以下路径为 Next.js 实际路由路径，对应截图位于 `public` 目录。

- 首页 `/`

	![Home](public/image-5.png)

- 登录页面 `/sign-in`

	![Sign In](public/image-4.png)

- 面板 `/main/dashboard`

	![Dashboard](public/image.png)

- 存货 `/main/inventory`

	![Inventory](public/image-1.png)

- 添加产品 `/main/add-product`

	![Add Product](public/image-2.png)

- 设置 `/main/settings`

	![Settings](public/image-3.png)

---

## 后续可扩展方向

- 编辑产品信息（更新价格、数量等）
- 导出库存报表（CSV / Excel）
- 更细粒度的权限控制（团队、多用户协作）
- 自定义图表与报表时间范围

欢迎在此基础上继续演进自己的库存管理系统。
