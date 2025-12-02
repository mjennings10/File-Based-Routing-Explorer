# File-Based Routing Explorer

A beginner-friendly Next.js application demonstrating file-based routing concepts using the App Router.

**Part of The Apex Room Fundamentals Series**

---

## What is This?

This is an interactive "routing playground" designed to help beginners understand how Next.js App Router file-based routing works. Instead of reading documentation, you can explore routes hands-on and see exactly how folder structure maps to URLs.

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/file-based-routing-explorer.git

# Navigate to the project
cd file-based-routing-explorer

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routing Concepts Demonstrated

### 1. Basic Pages

Simple routes created by adding folders with `page.tsx` files.

| Route      | File Location           |
| ---------- | ----------------------- |
| `/`        | `app/page.tsx`          |
| `/about`   | `app/about/page.tsx`    |
| `/contact` | `app/contact/page.tsx`  |

**Key Concept:** Folder name = URL segment

### 2. Nested Routes

Routes inside routes, sharing a common parent.

| Route                 | File Location                      |
| --------------------- | ---------------------------------- |
| `/dashboard`          | `app/dashboard/page.tsx`           |
| `/dashboard/profile`  | `app/dashboard/profile/page.tsx`   |
| `/dashboard/settings` | `app/dashboard/settings/page.tsx`  |

**Key Concept:** Folders inside folders = nested URL paths

### 3. Shared Layouts

UI that wraps multiple pages. The dashboard has its own layout with a sidebar.

| Layout          | File Location              | Applies To              |
| --------------- | -------------------------- | ----------------------- |
| Root Layout     | `app/layout.tsx`           | All pages               |
| Dashboard Layout| `app/dashboard/layout.tsx` | All `/dashboard/*` pages|

**Key Concept:** `layout.tsx` files wrap all pages in that folder and subfolders

### 4. Dynamic Routes

Routes with URL parameters using `[param]` folder syntax.

| Route              | File Location                  | Example URLs              |
| ------------------ | ------------------------------ | ------------------------- |
| `/products/[id]`   | `app/products/[id]/page.tsx`   | `/products/1`, `/products/42` |

**Key Concept:** `[brackets]` create dynamic segments that capture URL values

### 5. Catch-All Routes

Routes that capture multiple URL segments using `[...param]` syntax.

| Route              | File Location                    | Example URLs                     |
| ------------------ | -------------------------------- | -------------------------------- |
| `/docs/[...slug]`  | `app/docs/[...slug]/page.tsx`    | `/docs/intro`, `/docs/guide/basics/setup` |

**Key Concept:** `[...spread]` captures any number of path segments as an array

### 6. Navigation with `<Link>`

Client-side navigation using Next.js `<Link>` component for fast, SPA-like transitions.

## Project Structure

```
app/
├── layout.tsx              # Root layout (navigation, footer)
├── globals.css             # Global styles
├── page.tsx                # Home page (/)
│
├── about/
│   └── page.tsx            # /about
│
├── contact/
│   └── page.tsx            # /contact
│
├── routes/
│   └── page.tsx            # /routes (routing map)
│
├── dashboard/
│   ├── layout.tsx          # Dashboard layout (sidebar)
│   ├── page.tsx            # /dashboard
│   ├── profile/
│   │   └── page.tsx        # /dashboard/profile
│   └── settings/
│       └── page.tsx        # /dashboard/settings
│
├── products/
│   ├── page.tsx            # /products (list)
│   └── [id]/
│       └── page.tsx        # /products/:id (detail)
│
└── docs/
    ├── page.tsx            # /docs (index)
    └── [...slug]/
        └── page.tsx        # /docs/* (catch-all)

components/
└── Navigation.tsx          # Main navigation component
```

## Routing Diagram

```mermaid
graph TD
    A["/"] --> B["/about"]
    A --> C["/contact"]
    A --> D["/routes"]
    A --> E["/dashboard"]
    A --> F["/products"]
    A --> G["/docs"]

    E --> E1["/dashboard/profile"]
    E --> E2["/dashboard/settings"]

    F --> F1["/products/[id]"]

    G --> G1["/docs/[...slug]"]

    style A fill:#e0f2fe
    style E fill:#fef3c7
    style E1 fill:#fef3c7
    style E2 fill:#fef3c7
    style F1 fill:#dcfce7
    style G1 fill:#f3e8ff
```

**Legend:**
- Blue: Basic pages
- Yellow: Nested routes (shared layout)
- Green: Dynamic routes
- Purple: Catch-all routes

## Modules Supported

This project is designed to support the following Campus modules:

- [ ] Introduction to Next.js Routing
- [ ] Understanding the App Router
- [ ] Building Pages with File-Based Routing
- [ ] Working with Layouts
- [ ] Dynamic Routes and Parameters
- [ ] Advanced Routing Patterns
- [ ] Navigation Best Practices

*Module links to be added as they are published.*

## Key Files to Study

| File | Concept |
|------|---------|
| `app/layout.tsx` | Root layout, global UI |
| `app/dashboard/layout.tsx` | Nested layouts |
| `app/products/[id]/page.tsx` | Dynamic routes |
| `app/docs/[...slug]/page.tsx` | Catch-all routes |
| `components/Navigation.tsx` | `<Link>` component usage |

## Learning Tips

1. **Start at `/routes`** - See all routes at a glance
2. **Read the comments** - Every file has explanatory comments
3. **Try random URLs** - See how dynamic and catch-all routes handle them
4. **Check the browser URL** - Notice how it matches the folder structure
5. **Create your own page** - Add a folder with `page.tsx` and watch it work!

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [React 18](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling

## Contributing

This is an educational project. If you find errors or have suggestions for improving the learning experience, please open an issue!

## License

MIT License - Feel free to use this for learning and teaching.

---

**The Apex Room - Fundamentals Series**

*Building foundations, one concept at a time.*
