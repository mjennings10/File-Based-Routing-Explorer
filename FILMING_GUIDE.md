# File-Based Routing Explorer - Filming Guide

A complete guide for filming and demonstrating the File-Based Routing Explorer project.

---

## Table of Contents

1. [Pre-Recording Setup](#pre-recording-setup)
2. [Project Overview Script](#project-overview-script)
3. [Demo Walkthrough](#demo-walkthrough)
4. [Sample Data Reference](#sample-data-reference)
5. [Talking Points Per Feature](#talking-points-per-feature)
6. [Terminal Commands](#terminal-commands)
7. [Troubleshooting](#troubleshooting)

---

## Pre-Recording Setup

### Environment Preparation

```bash
# Navigate to project
cd /home/user/File-Based-Routing-Explorer

# Install dependencies (if needed)
npm install

# Start development server
npm run dev
```

### Browser Setup
- Open browser to `http://localhost:3000`
- Clear browser history/cache for clean demo
- Set browser zoom to 100% for consistent recording
- Recommended browser: Chrome or Firefox

### IDE/Editor Setup
- Open project in VS Code or preferred editor
- Collapse all folders initially
- Set theme to high-contrast for visibility
- Font size: 14-16px recommended

### Screen Layout
- **Split screen recommended:** Browser (left) + File Explorer (right)
- Resolution: 1920x1080 or higher

---

## Project Overview Script

### Opening Statement (30 seconds)

> "Welcome to the File-Based Routing Explorer! This is Project 1 in The Apex Room Fundamentals Series.
>
> Today we're going to explore one of Next.js's most powerful features: file-based routing. Unlike traditional React apps where you manually configure routes, Next.js uses your folder structure to automatically create routes.
>
> Let's see how it works!"

### Key Concepts to Introduce

| Concept | One-Liner |
|---------|-----------|
| File-Based Routing | "Your folder structure IS your route structure" |
| page.tsx | "Every page.tsx file becomes a route" |
| layout.tsx | "Layouts wrap pages and share UI across routes" |
| Dynamic Routes | "Square brackets capture URL parameters" |
| Catch-All Routes | "Triple dot syntax captures multiple segments" |

---

## Demo Walkthrough

### Scene 1: Project Structure (2-3 minutes)

**Show:** File explorer / VS Code sidebar

**Talk through the structure:**

```
app/
├── page.tsx           → "This is our home page at /"
├── layout.tsx         → "Root layout wraps EVERY page"
├── about/
│   └── page.tsx       → "Creates /about route"
├── contact/
│   └── page.tsx       → "Creates /contact route"
├── dashboard/
│   ├── layout.tsx     → "Nested layout - sidebar UI"
│   ├── page.tsx       → "Creates /dashboard route"
│   ├── profile/
│   │   └── page.tsx   → "Creates /dashboard/profile"
│   └── settings/
│       └── page.tsx   → "Creates /dashboard/settings"
├── products/
│   ├── page.tsx       → "Creates /products list"
│   └── [id]/
│       └── page.tsx   → "Dynamic! Creates /products/ANY-ID"
└── docs/
    ├── page.tsx       → "Creates /docs index"
    └── [...slug]/
        └── page.tsx   → "Catch-all! Handles /docs/anything/here"
```

**Key talking point:**
> "Notice how the folder names match the URL segments. No router configuration needed - Next.js figures it out from your file structure!"

---

### Scene 2: Basic Pages Demo (2 minutes)

**URLs to visit:**
1. `http://localhost:3000/` - Home page
2. `http://localhost:3000/about` - About page
3. `http://localhost:3000/contact` - Contact page

**Demonstrate:**
1. Click each link in navigation
2. Show URL changes in browser
3. Point out the info boxes explaining the routing concept

**Script:**
> "Let's start simple. Each of these pages - home, about, contact - has its own folder with a page.tsx file. The folder name becomes the URL."

---

### Scene 3: Nested Layouts Demo (3 minutes)

**URLs to visit:**
1. `http://localhost:3000/dashboard` - Dashboard home
2. `http://localhost:3000/dashboard/profile` - Profile (note: sidebar stays!)
3. `http://localhost:3000/dashboard/settings` - Settings (sidebar still there!)

**Demonstrate:**
1. Navigate between dashboard pages
2. **Key visual:** The sidebar STAYS while content changes
3. Show the layout.tsx file that creates this behavior

**Script:**
> "Watch the sidebar as I navigate. It doesn't reload! That's because dashboard/layout.tsx wraps all pages inside the dashboard folder. The layout persists across navigation - this is huge for user experience."

**Show code:**
```typescript
// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return (
    <div className="flex">
      <aside>/* Sidebar that persists */</aside>
      <main>{children}</main>  {/* Pages render here */}
    </div>
  );
}
```

---

### Scene 4: Dynamic Routes Demo (4 minutes)

**URLs to demonstrate:**

| URL | Expected Result |
|-----|-----------------|
| `/products` | Product list with 4 items |
| `/products/1` | "Routing Handbook" - $29.99 |
| `/products/2` | "Next.js Mastery Course" - $49.99 |
| `/products/3` | "React Fundamentals Guide" - $19.99 |
| `/products/42` | "The Answer to Everything" - $42.00 |
| `/products/999` | "Product Not Found" (but route works!) |
| `/products/hello` | "Product Not Found" (strings work too!) |

**Demonstrate:**
1. Start at `/products` - show the list
2. Click on "Routing Handbook" (id: 1)
3. Point out the captured parameter display
4. Manually change URL to `/products/42` - show easter egg
5. Try `/products/999` - show graceful handling
6. Try `/products/hello` - show strings work

**Script:**
> "Dynamic routes use square brackets. The [id] folder captures whatever comes after /products/ and makes it available as a parameter.
>
> Try typing ANY value after /products/ - it works! The route handles it, and we decide what to render based on the captured value."

**Show code:**
```typescript
// app/products/[id]/page.tsx
export default async function ProductDetailPage({ params }) {
  const { id } = await params;  // "1", "42", "hello", etc.
  const product = products[id]; // Look up in our data
  // Render product or "not found" message
}
```

---

### Scene 5: Catch-All Routes Demo (4 minutes)

**URLs to demonstrate:**

| URL | Captured slug[] |
|-----|-----------------|
| `/docs` | Docs index page |
| `/docs/getting-started` | `["getting-started"]` |
| `/docs/routing/pages` | `["routing", "pages"]` |
| `/docs/advanced/catch-all` | `["advanced", "catch-all"]` |
| `/docs/a/b/c/d/e/f` | `["a", "b", "c", "d", "e", "f"]` |
| `/docs/anything/you/can/imagine` | `["anything", "you", "can", "imagine"]` |

**Demonstrate:**
1. Start at `/docs` - show the index
2. Click "Introduction" link - show breadcrumb navigation
3. Navigate to `/docs/routing/pages` - show multi-segment capture
4. **Live typing:** Change URL to `/docs/anything/you/want`
5. Point out the slug array visualization

**Script:**
> "Catch-all routes use three dots: [...slug]. This captures EVERYTHING after /docs/ as an array. Watch the slug parameter as I add more segments to the URL.
>
> This is perfect for documentation sites, file browsers, or any nested content structure where you don't know the depth ahead of time."

**Show code:**
```typescript
// app/docs/[...slug]/page.tsx
export default async function DocPage({ params }) {
  const { slug } = await params;
  // slug = ["getting-started", "installation"]
  // Use this to build breadcrumbs, fetch content, etc.
}
```

---

### Scene 6: Route Map Overview (1 minute)

**URL:** `http://localhost:3000/routes`

**Demonstrate:**
- Show the complete route table
- Point out the structure visualization

**Script:**
> "If you ever get lost, the Routes Map page shows every route in our app, the file that creates it, and what routing concept it demonstrates."

---

## Sample Data Reference

### Products Data

```typescript
const products = {
  "1": {
    name: "Routing Handbook",
    price: 29.99,
    description: "Master file-based routing"
  },
  "2": {
    name: "Next.js Mastery Course",
    price: 49.99,
    description: "Complete Next.js guide"
  },
  "3": {
    name: "React Fundamentals Guide",
    price: 19.99,
    description: "Learn React basics"
  },
  "42": {
    name: "The Answer to Everything",
    price: 42.00,
    description: "The ultimate answer"
  }
};
```

### Documentation Structure

```typescript
const docSections = [
  {
    title: "Getting Started",
    links: [
      { href: "/docs/getting-started", label: "Introduction" },
      { href: "/docs/getting-started/installation", label: "Installation" },
      { href: "/docs/getting-started/quick-start", label: "Quick Start" }
    ]
  },
  {
    title: "Routing",
    links: [
      { href: "/docs/routing", label: "Overview" },
      { href: "/docs/routing/pages", label: "Pages" },
      { href: "/docs/routing/layouts", label: "Layouts" },
      { href: "/docs/routing/dynamic-routes", label: "Dynamic Routes" }
    ]
  },
  {
    title: "Advanced",
    links: [
      { href: "/docs/advanced/catch-all", label: "Catch-All Routes" },
      { href: "/docs/advanced/nested/deep/example", label: "Deep Nesting Example" }
    ]
  }
];
```

### Test URLs for Dynamic Routes

| Category | URLs to Try |
|----------|-------------|
| **Valid Products** | `/products/1`, `/products/2`, `/products/3`, `/products/42` |
| **Invalid Products** | `/products/999`, `/products/abc`, `/products/test` |
| **Edge Cases** | `/products/0`, `/products/-1`, `/products/hello-world` |
| **Catch-All Simple** | `/docs/intro`, `/docs/guide` |
| **Catch-All Nested** | `/docs/a/b`, `/docs/x/y/z`, `/docs/one/two/three/four` |
| **Catch-All Creative** | `/docs/anything/you/want/goes/here` |

---

## Talking Points Per Feature

### 1. File-Based Routing Basics

**Key points:**
- No `react-router` or route configuration files needed
- Folder structure = URL structure
- `page.tsx` is the magic file name
- Colocation: components, styles, tests can live alongside pages

**Analogy:**
> "Think of it like folders on your computer. Just like you navigate to Documents/Projects/MyApp, users navigate to /documents/projects/myapp"

### 2. Layouts

**Key points:**
- `layout.tsx` wraps child pages
- Perfect for shared UI (navigation, sidebars, footers)
- Layouts persist across navigation - no re-render!
- Can be nested at any level

**Analogy:**
> "A layout is like a picture frame. The frame stays the same, but you can swap out the picture inside."

### 3. Dynamic Routes

**Key points:**
- Square brackets `[param]` capture single segments
- Parameter available via `params` prop
- Works with any string value
- One file handles infinite possible URLs

**Analogy:**
> "It's like a mail slot. The slot stays the same shape, but any letter can pass through. The slot doesn't care what's in the letter."

### 4. Catch-All Routes

**Key points:**
- `[...slug]` captures multiple segments as array
- Handles unknown depth of nesting
- Perfect for docs, blogs, file browsers
- Breadcrumbs become trivial to implement

**Analogy:**
> "If dynamic routes are a mail slot, catch-all routes are a delivery truck. They'll take any package, no matter how many boxes are stacked together."

---

## Terminal Commands

### Starting the Project

```bash
# Install dependencies
npm install

# Start dev server (default port 3000)
npm run dev

# Start on different port
PORT=3001 npm run dev

# Production build
npm run build && npm start
```

### Useful During Filming

```bash
# Show file structure
tree app/ -I 'node_modules'

# Quick file contents preview
cat app/products/[id]/page.tsx

# Check what port server is on
lsof -i :3000
```

---

## Troubleshooting

### Common Issues

| Problem | Solution |
|---------|----------|
| Port 3000 in use | Run `PORT=3001 npm run dev` or kill existing process |
| Changes not showing | Hard refresh (Cmd+Shift+R / Ctrl+Shift+R) |
| Build errors | Delete `.next` folder and restart: `rm -rf .next && npm run dev` |
| TypeScript errors | Check that all `params` are awaited (Next.js 15+ requirement) |

### Pre-Recording Checklist

- [ ] `npm install` completed successfully
- [ ] Dev server running on `http://localhost:3000`
- [ ] All 6 navigation links working
- [ ] Products page showing 4 items
- [ ] Dashboard sidebar persisting across navigation
- [ ] Catch-all routes generating breadcrumbs
- [ ] Browser cache cleared
- [ ] Editor/IDE open with project
- [ ] Screen recording software ready

---

## Closing Statement

> "And that's file-based routing in Next.js! Remember:
>
> 1. **Folders become routes** - just create a folder
> 2. **page.tsx makes it visitable** - the magic file
> 3. **layout.tsx shares UI** - no more prop drilling for navbars
> 4. **[brackets] capture params** - infinite routes from one file
> 5. **[...spread] catches all** - handle any depth of nesting
>
> The best way to learn is to experiment. Clone this repo, add new pages, break things, and see what happens. Happy routing!"

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS ROUTING CHEATSHEET                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  BASIC ROUTE                                                    │
│  app/about/page.tsx        →  /about                           │
│                                                                 │
│  NESTED ROUTE                                                   │
│  app/blog/posts/page.tsx   →  /blog/posts                      │
│                                                                 │
│  DYNAMIC ROUTE                                                  │
│  app/users/[id]/page.tsx   →  /users/123, /users/abc           │
│                                                                 │
│  CATCH-ALL ROUTE                                                │
│  app/docs/[...slug]/page.tsx → /docs/a, /docs/a/b/c            │
│                                                                 │
│  LAYOUT (shared UI)                                             │
│  app/dashboard/layout.tsx  →  wraps all /dashboard/* pages     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

*File-Based Routing Explorer - The Apex Room Fundamentals Series*
