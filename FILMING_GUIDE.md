# File-Based Routing Explorer - Filming Guide

A complete guide for recording a demo video of the File-Based Routing Explorer project.

---

## Pre-Recording Setup

### 1. Start the Development Server
```bash
cd file-based-routing-explorer
npm install
npm run dev
```

### 2. Browser Setup
- Use Chrome or Firefox (clean profile recommended)
- Set browser window to **1920x1080** or **1280x720**
- Clear browser history/cache for clean URL bar
- Consider using a browser extension to show keystrokes

### 3. Editor Setup (if showing code)
- Open VS Code with the project
- Set font size to **16-18px** for readability
- Collapse node_modules in sidebar
- Have `app/` folder expanded

---

## Recording Script

### Scene 1: Introduction (30 seconds)

**Show:** Home page at `http://localhost:3000`

**Talking Points:**
- "This is the File-Based Routing Explorer"
- "A hands-on playground to learn how Next.js App Router works"
- "Let's explore how folder structure maps directly to URLs"

---

### Scene 2: Basic Pages (1-2 minutes)

**Demo Flow:**

| Step | Action | URL | What to Say |
|------|--------|-----|-------------|
| 1 | Start on Home | `/` | "This is our home page, rendered from `app/page.tsx`" |
| 2 | Click "About" | `/about` | "Click About - notice the URL changes to `/about`" |
| 3 | Click "Contact" | `/contact` | "Same pattern - `/contact` comes from the contact folder" |

**Key Point to Emphasize:**
> "In Next.js App Router, the folder name becomes the URL. It's that simple."

**Show in Editor (optional):**
```
app/
├── page.tsx        → /
├── about/
│   └── page.tsx    → /about
└── contact/
    └── page.tsx    → /contact
```

---

### Scene 3: Nested Routes & Layouts (2-3 minutes)

**Demo Flow:**

| Step | Action | URL | What to Say |
|------|--------|-----|-------------|
| 1 | Click "Dashboard" | `/dashboard` | "Now let's look at nested routes" |
| 2 | Point out sidebar | - | "Notice this sidebar - it comes from a layout file" |
| 3 | Click "Profile" | `/dashboard/profile` | "Click Profile - URL changes but sidebar stays!" |
| 4 | Click "Settings" | `/dashboard/settings` | "Same with Settings - the layout persists" |

**Key Points to Emphasize:**
> "Layouts wrap all pages in their folder. The sidebar is defined once in `dashboard/layout.tsx` and automatically appears on all dashboard pages."

> "This is powerful - you don't repeat UI code, and React preserves state between navigations."

**Show in Editor (optional):**
```
app/dashboard/
├── layout.tsx      → Sidebar (shared)
├── page.tsx        → /dashboard
├── profile/
│   └── page.tsx    → /dashboard/profile
└── settings/
    └── page.tsx    → /dashboard/settings
```

---

### Scene 4: Dynamic Routes (2-3 minutes)

**Demo Flow:**

| Step | Action | URL | What to Say |
|------|--------|-----|-------------|
| 1 | Click "Products" | `/products` | "Now for dynamic routes - routes with parameters" |
| 2 | Click first product | `/products/1` | "Click a product - see the URL has `/products/1`" |
| 3 | Point out info box | - | "The page captures `id = 1` from the URL" |
| 4 | Go back, click another | `/products/42` | "Different product, same page file handles it" |

**Manual URL Demo:**

| URL to Type | Result | What to Say |
|-------------|--------|-------------|
| `/products/999` | "Not Found" state | "Try a product that doesn't exist - route still works!" |
| `/products/hello` | "Not Found" state | "Even text works - the `[id]` captures ANY value" |
| `/products/my-cool-product` | "Not Found" state | "You decide how to handle it in your code" |

**Key Point to Emphasize:**
> "The `[id]` folder with brackets creates a dynamic segment. One file handles infinite possible URLs."

**Show in Editor (optional):**
```
app/products/
├── page.tsx        → /products (list)
└── [id]/
    └── page.tsx    → /products/1, /products/42, /products/anything
```

---

### Scene 5: Catch-All Routes (2-3 minutes)

**Demo Flow:**

| Step | Action | URL | What to Say |
|------|--------|-----|-------------|
| 1 | Click "Docs" | `/docs` | "Catch-all routes are even more flexible" |
| 2 | Click "Getting Started" | `/docs/getting-started` | "One segment captured" |
| 3 | Click "Installation" | `/docs/getting-started/installation` | "Two segments captured!" |
| 4 | Click "Deep Nesting" | `/docs/advanced/nested/deep/example` | "Four segments - all from one file!" |

**Manual URL Demo:**

| URL to Type | Captured Slug | What to Say |
|-------------|---------------|-------------|
| `/docs/anything` | `["anything"]` | "Any single segment works" |
| `/docs/a/b/c` | `["a", "b", "c"]` | "Multiple segments become an array" |
| `/docs/guide/react/hooks/usestate/examples` | `["guide", "react", "hooks", "usestate", "examples"]` | "As deep as you want!" |

**Key Point to Emphasize:**
> "The `[...slug]` with three dots catches ANY number of segments. Perfect for documentation sites, file browsers, or flexible content systems."

**Show in Editor (optional):**
```
app/docs/
├── page.tsx           → /docs
└── [...slug]/
    └── page.tsx       → /docs/*, /docs/*/*, /docs/*/*/*, etc.
```

---

### Scene 6: Routes Map Page (1 minute)

**Demo Flow:**

| Step | Action | URL | What to Say |
|------|--------|-----|-------------|
| 1 | Click "Routes Map" | `/routes` | "This page shows everything at a glance" |
| 2 | Scroll through table | - | "Every route, its file location, and a link to try it" |
| 3 | Point out folder structure | - | "The folder structure diagram shows the full picture" |

**Key Point to Emphasize:**
> "When learning routing, having a map like this helps you see the patterns."

---

### Scene 7: Navigation Component (1 minute)

**Demo Flow:**

| Step | Action | What to Say |
|------|--------|-------------|
| 1 | Click between pages quickly | "Notice how fast navigation is - no full page reload" |
| 2 | Point out active state | "The nav highlights the current section" |
| 3 | Watch network tab (optional) | "Next.js prefetches linked pages for instant navigation" |

**Key Point to Emphasize:**
> "The `<Link>` component gives you SPA-like speed with the simplicity of regular links."

---

### Scene 8: Wrap-Up (30 seconds)

**Show:** Home page or Routes Map

**Talking Points:**
- "That's file-based routing in Next.js App Router"
- "Folders become URLs, layouts wrap pages, brackets create dynamic segments"
- "Clone this repo and experiment yourself!"

---

## Quick Reference: All Demo URLs

### Basic Pages
```
http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/contact
http://localhost:3000/routes
```

### Nested Routes (with Layout)
```
http://localhost:3000/dashboard
http://localhost:3000/dashboard/profile
http://localhost:3000/dashboard/settings
```

### Dynamic Routes
```
http://localhost:3000/products
http://localhost:3000/products/1
http://localhost:3000/products/2
http://localhost:3000/products/3
http://localhost:3000/products/42
http://localhost:3000/products/999
http://localhost:3000/products/hello
http://localhost:3000/products/my-awesome-product
```

### Catch-All Routes
```
http://localhost:3000/docs
http://localhost:3000/docs/getting-started
http://localhost:3000/docs/getting-started/installation
http://localhost:3000/docs/getting-started/quick-start
http://localhost:3000/docs/routing
http://localhost:3000/docs/routing/pages
http://localhost:3000/docs/routing/layouts
http://localhost:3000/docs/routing/dynamic-routes
http://localhost:3000/docs/advanced/catch-all
http://localhost:3000/docs/advanced/nested/deep/example
http://localhost:3000/docs/any/path/you/want/to/try
http://localhost:3000/docs/a/b/c/d/e/f/g
```

---

## Demo Data Reference

### Products (defined in code)

| ID | Name | Price | URL |
|----|------|-------|-----|
| 1 | Routing Handbook | $29.99 | `/products/1` |
| 2 | Next.js Mastery Course | $49.99 | `/products/2` |
| 3 | React Fundamentals Guide | $19.99 | `/products/3` |
| 42 | The Answer to Everything | $42.00 | `/products/42` |

### Documentation Sections (defined in code)

**Getting Started**
- `/docs/getting-started` - Introduction
- `/docs/getting-started/installation` - Installation
- `/docs/getting-started/quick-start` - Quick Start

**Routing**
- `/docs/routing` - Overview
- `/docs/routing/pages` - Pages
- `/docs/routing/layouts` - Layouts
- `/docs/routing/dynamic-routes` - Dynamic Routes

**Advanced**
- `/docs/advanced/catch-all` - Catch-All Routes
- `/docs/advanced/nested/deep/example` - Deep Nesting Example

---

## Routing Concepts Cheat Sheet

| Concept | Folder Syntax | Example URL | Use Case |
|---------|---------------|-------------|----------|
| Basic Page | `folder/page.tsx` | `/about` | Static pages |
| Nested Route | `parent/child/page.tsx` | `/dashboard/settings` | Hierarchical content |
| Layout | `folder/layout.tsx` | Wraps all children | Shared UI (nav, sidebar) |
| Dynamic Route | `[param]/page.tsx` | `/products/123` | Single variable segment |
| Catch-All | `[...param]/page.tsx` | `/docs/a/b/c` | Multiple variable segments |

---

## Suggested B-Roll Shots

1. **Code Editor** - Show the `app/` folder structure
2. **Terminal** - Running `npm run dev`
3. **Browser DevTools** - Network tab showing prefetch
4. **Side-by-side** - Code file next to rendered page
5. **URL Bar Close-up** - Changing URLs as you navigate

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Run `npm run dev -- -p 3001` |
| Styles not loading | Restart dev server |
| Changes not showing | Hard refresh (Cmd+Shift+R) |
| TypeScript errors | Run `npm install` again |

---

## Recording Checklist

- [ ] Dev server running
- [ ] Browser at correct resolution
- [ ] URL bar visible
- [ ] No personal bookmarks visible
- [ ] Notifications silenced
- [ ] Script printed/nearby
- [ ] Demo URLs list ready
- [ ] Editor open (if showing code)

---

*Good luck with your recording!*
