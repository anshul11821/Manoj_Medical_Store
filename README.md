# Manoj Medical & General Store

A simple, premium-looking e-commerce website with an admin panel for a medical
& general store. Built with **Next.js (App Router) + TypeScript**, **Tailwind CSS**,
**shadcn/ui**, **Motion** animations, and **Prisma + SQLite** (zero-setup local
database).

- **Storefront** (`/`): animated hero, responsive product grid, search, category
  filters, product detail pages, light/dark mode.
- **Admin panel** (`/admin`): email + password login, product dashboard, add/edit
  forms with image upload, delete with confirmation.

---

## 1. Prerequisites

- **Node.js 18.18+** (tested on Node 22) and npm.

## 2. Install dependencies

```bash
npm install
```

## 3. Set up environment variables

A `.env` file is already included for local development. Review/edit it:

```env
DATABASE_URL="file:./dev.db"          # SQLite database file

ADMIN_EMAIL="admin@manojstore.com"    # admin login email
ADMIN_PASSWORD="changeme123"          # admin login password  ← change this
SESSION_SECRET="..."                  # any long random string (signs the session cookie)
```

> `.env.example` documents every variable. **Change `ADMIN_PASSWORD` and
> `SESSION_SECRET`** before deploying anywhere public.

## 4. Create the database & run the migration

```bash
npx prisma migrate dev
```

This creates `prisma/dev.db` and the `Product` table.

## 5. Seed sample products

```bash
npm run db:seed
```

Inserts 6 realistic sample products (medicines + general items), including one
out-of-stock and several discounted items so you can see every UI state.

## 6. Start the dev server

```bash
npm run dev
```

- Storefront → http://localhost:3000
- Admin panel → http://localhost:3000/admin
  (log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`)

> If port 3000 is taken, run `npm run dev -- -p 3100` and use that port instead.

---

## Adding a product through the admin panel

1. Go to **http://localhost:3000/admin** and log in.
2. Click **“Add product”** (top-right).
3. Fill in the form:
   - **Name**, **Category**, and **Selling price** are required.
   - **MRP** (optional) shows a strikethrough + discount badge when higher than price.
   - **Stock quantity** of `0` shows an “Out of stock” badge automatically.
   - **Product image**: either **upload a file** (saved to `/public/uploads`) or
     **paste an image URL** in the field below.
   - Tick **“Prescription required”** for medicines that need a prescription.
4. Click **“Create product”**. You’ll return to the dashboard and the product
   appears immediately on the storefront.

To **edit** or **delete**, use the buttons on each row of the dashboard table
(delete asks for confirmation).

---

## Project structure

```
prisma/
  schema.prisma        # Product model + datasource (SQLite)
  seed.ts              # sample product seed script
public/uploads/        # uploaded product images live here
src/
  app/
    page.tsx                       # storefront home (hero + grid + search/filter)
    product/[id]/page.tsx          # product detail
    template.tsx                   # page-transition animation
    layout.tsx                     # root layout + theme provider + toaster
    admin/
      login/page.tsx               # admin login (public)
      (protected)/                 # auth-gated group
        layout.tsx                 # redirects to /admin/login if not signed in
        page.tsx                   # dashboard table
        products/new/page.tsx      # add product
        products/[id]/edit/page.tsx# edit product
    api/
      auth/login|logout/route.ts   # session cookie auth
      products/route.ts            # GET list / POST create
      products/[id]/route.ts       # GET / PUT / DELETE
      upload/route.ts              # image upload → /public/uploads
  components/
    Header, Hero, ProductCard, ProductGrid, SearchFilter,
    AdminNav, ProductForm, DeleteButton, ThemeToggle, theme-provider
    ui/                            # shadcn/ui components
  lib/
    prisma.ts        # shared Prisma client
    auth.ts          # admin session helpers (HMAC cookie)
    validation.ts    # product input validation + category list
    format.ts        # price/discount formatting
    utils.ts         # cn() class helper
```

---

## Design & animation notes

- **Theme**: "Trust Blue" palette via shadcn/ui HSL tokens in `globals.css`.
  Light + dark mode with a toggle (defaults to the visitor's system setting).
- **Animations** use **Motion**: hero entrance, scroll-triggered staggered
  product cards, hover lift, and page transitions. Heavy effects are limited to
  the hero; the product grid stays light and fast.
- **Accessibility**: all non-essential motion is disabled when the OS
  `prefers-reduced-motion` setting is on.

### Optional: shadcn MCP server (Aceternity / Magic UI)

`.mcp.json` registers the official **shadcn MCP server** and `components.json`
registers the **Aceternity UI** (`@aceternity`) and **Magic UI** (`@magicui`)
registries. After restarting your editor/agent, you can install components from
them, e.g.:

```bash
npx shadcn@latest add @magicui/animated-gradient-text
npx shadcn@latest add @aceternity/spotlight
```

---

## Switching from SQLite to PostgreSQL later

1. In `prisma/schema.prisma`, change `provider = "sqlite"` to
   `provider = "postgresql"`.
2. Set `DATABASE_URL` in `.env` to your PostgreSQL connection string.
3. Run `npx prisma migrate dev`.

No application code changes are needed — Prisma handles the rest.

---

## Useful scripts

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the dev server                      |
| `npm run build`        | Production build                          |
| `npm start`            | Run the production build                  |
| `npm run db:seed`      | Re-seed sample products (clears existing) |
| `npx prisma studio`    | Visual database browser                   |
| `npx prisma migrate dev` | Create/apply database migrations        |
