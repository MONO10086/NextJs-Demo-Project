## Inventory Management System

Inventory Management System is a full‑stack application built with Next.js App Router and Prisma. Each authenticated user owns an isolated set of products and can quickly understand stock status, quantities, and total value through a visual dashboard. The current UI focuses on adding and deleting products, but the domain is ready for further CRUD extensions.

> This project is based on the project by YouTuber PedroTech (https://www.youtube.com/watch?v=L5CsIkO5xv4).

---

## Features

- **Authentication**

	- Uses [Stack](https://stack-auth.com/) for sign‑in / sign‑out
	- Unauthenticated users trying to access protected routes are redirected to `/sign-in`

- **Dashboard (`/main/dashboard`)**

	- Key metrics: total products, total inventory value, number of low‑stock products
	- Chart of new products created in the last 12 weeks (powered by Recharts)
	- Recent products with stock status (in stock / low stock / out of stock)

- **Inventory List (`/main/inventory`)**

	- Search products by name (case‑insensitive)
	- Paginated list (default 5 items per page)
	- View name, SKU, price, quantity, and low‑stock threshold
	- Delete products via a server action with user ownership check

- **Add Product (`/main/add-product`)**

	- Create a new product via a form with the following fields:
		- Name
		- Quantity
		- Price
		- SKU (optional)
		- Low‑stock threshold (optional)
	- Uses Zod for server‑side validation
	- On success, redirects back to `/main/inventory`

- **Layout & Navigation**

	- Fixed left sidebar with primary navigation
	- Integrates Stack's `UserButton` to show user information
	- Main content area renders the active page: Dashboard / Inventory / Add Product / Settings

---

## Tech Stack

- Framework: Next.js 16 (App Router)
- Language: TypeScript + React 18
- UI & Styling: Tailwind CSS v4
- Charts: Recharts
- Icons: lucide-react
- Auth: `@stackframe/stack` (Stack Auth)
- ORM: Prisma
- Database: PostgreSQL (configured via `DATABASE_URL`)

---

## Data Model

The `Product` model is defined in `prisma/schema.prisma`:

- `id`: primary key (cuid)
- `userId`: owner user (Stack user ID)
- `name`: product name
- `sku`: SKU, optional and unique
- `price`: unit price (Decimal with 2 fractional digits)
- `quantity`: stock quantity (default 0)
- `lowStockAt`: low‑stock threshold, optional
- `createdAt` / `updatedAt`: timestamps

All read and write operations are scoped by `userId`, ensuring that each user can only see and manipulate their own data.

---

## Getting Started

### 1. Prerequisites

- Node.js (18+ recommended)
- A package manager: npm / pnpm / yarn
- A running PostgreSQL instance

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env` file at the project root with at least:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DB_NAME?schema=public"
```

For Stack Auth, follow the official documentation and add the corresponding `STACK_...` variables according to your Stack project configuration.
After executing the npm command, visit https://app.stack-auth.com to obtain environment variables.
 ![Stack Auth](image.png)
![Stack Auth](image-1.png)

### 4. Initialize the Database

Run Prisma migrations and (optionally) seed data:

```bash
npx prisma migrate dev

## or
npx prisma migrate dev --name init

# Optional: seed data (depends on prisma/seed.ts)
npx prisma db seed
```

### 5. Start the Development Server

```bash
npm run dev
```

Then open <http://localhost:3000> in your browser.

---

## Main Pages

- **Home `/`**
	- Marketing‑style landing page
	- Provides a "Sign In" button that leads into the app

- **Sign In `/sign-in`**
	- Uses Stack's `<SignIn />` component
	- On successful sign‑in, redirects to `/main/dashboard`

- **Dashboard `/main/dashboard`**
	- High‑level overview of the current user's inventory with key metrics and charts

- **Inventory `/main/inventory`**
	- Search, paginate, and delete products

- **Add Product `/main/add-product`**
	- Form for creating new products

- **Settings `/main/settings`**
	- Placeholder for future configuration options

---

## Screenshots

> Routes below are the actual Next.js paths. The corresponding images are stored in the `public` directory.

- Home `/`

	![Home](public/image-5.png)

- Sign In `/sign-in`

	![Sign In](public/image-4.png)

- Dashboard `/main/dashboard`

	![Dashboard](public/image.png)

- Inventory `/main/inventory`

	![Inventory](public/image-1.png)

- Add Product `/main/add-product`

	![Add Product](public/image-2.png)

- Settings `/main/settings`

	![Settings](public/image-3.png)

---

## Possible Future Improvements

- Edit product details (price, quantity, etc.)
- Export inventory reports (CSV / Excel)
- More granular access control (teams, multi‑user collaboration)
- Customizable reporting ranges and additional analytics charts

Feel free to extend this project and adapt it to your own inventory workflows.

