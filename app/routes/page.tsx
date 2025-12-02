import Link from "next/link";

/*
  ROUTES MAP PAGE - app/routes/page.tsx

  A visual overview of all routes in this application.
  This helps learners understand the routing structure at a glance.

  File Location: app/routes/page.tsx
  Route: /routes
*/

// All routes in our application with explanations
const routeGroups = [
  {
    title: "Basic Pages",
    description: "Simple pages created with page.tsx files in folders",
    routes: [
      { path: "/", file: "app/page.tsx", description: "Home page" },
      { path: "/about", file: "app/about/page.tsx", description: "About page" },
      { path: "/contact", file: "app/contact/page.tsx", description: "Contact page" },
      { path: "/routes", file: "app/routes/page.tsx", description: "This page!" },
    ],
  },
  {
    title: "Nested Routes (with Layout)",
    description: "Pages that share a common layout (dashboard sidebar)",
    routes: [
      { path: "/dashboard", file: "app/dashboard/page.tsx", description: "Dashboard home" },
      { path: "/dashboard/profile", file: "app/dashboard/profile/page.tsx", description: "User profile" },
      { path: "/dashboard/settings", file: "app/dashboard/settings/page.tsx", description: "Settings" },
    ],
    layout: "app/dashboard/layout.tsx",
  },
  {
    title: "Dynamic Routes",
    description: "Routes with URL parameters using [param] syntax",
    routes: [
      { path: "/products", file: "app/products/page.tsx", description: "Product list" },
      { path: "/products/[id]", file: "app/products/[id]/page.tsx", description: "Single product (any ID)" },
    ],
  },
  {
    title: "Catch-All Routes",
    description: "Routes that capture multiple URL segments with [...param]",
    routes: [
      { path: "/docs", file: "app/docs/page.tsx", description: "Docs index" },
      { path: "/docs/[...slug]", file: "app/docs/[...slug]/page.tsx", description: "Any docs path" },
    ],
  },
];

export default function RoutesMapPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Routes Map</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">All Routes in This Application</p>
        <p className="text-blue-700 mt-1">
          This page shows every route and the file that creates it. Use this as a reference!
        </p>
      </div>

      {/* Folder Structure Overview */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Folder Structure</h2>
        <div className="code-block text-xs overflow-x-auto">
          <pre>{`app/
├── layout.tsx              # Root layout (applies to all pages)
├── globals.css             # Global styles
├── page.tsx                # / (home)
│
├── about/
│   └── page.tsx            # /about
│
├── contact/
│   └── page.tsx            # /contact
│
├── routes/
│   └── page.tsx            # /routes (this page)
│
├── dashboard/
│   ├── layout.tsx          # Nested layout (sidebar)
│   ├── page.tsx            # /dashboard
│   ├── profile/
│   │   └── page.tsx        # /dashboard/profile
│   └── settings/
│       └── page.tsx        # /dashboard/settings
│
├── products/
│   ├── page.tsx            # /products
│   └── [id]/
│       └── page.tsx        # /products/:id (dynamic)
│
└── docs/
    ├── page.tsx            # /docs
    └── [...slug]/
        └── page.tsx        # /docs/* (catch-all)`}</pre>
        </div>
      </div>

      {/* Route Groups */}
      <div className="space-y-8">
        {routeGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-xl font-semibold mb-2">{group.title}</h2>
            <p className="text-gray-600 text-sm mb-3">{group.description}</p>

            {group.layout && (
              <p className="text-purple-600 text-sm mb-2">
                Shared Layout: <code className="bg-purple-100 px-1 rounded">{group.layout}</code>
              </p>
            )}

            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold">Route</th>
                    <th className="px-4 py-2 text-left font-semibold">File</th>
                    <th className="px-4 py-2 text-left font-semibold">Description</th>
                    <th className="px-4 py-2 text-left font-semibold">Try It</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {group.routes.map((route) => {
                    // Determine if this route can be directly linked
                    const isDynamic = route.path.includes("[");
                    const linkPath = isDynamic
                      ? route.path.replace("[id]", "1").replace("[...slug]", "example/page")
                      : route.path;

                    return (
                      <tr key={route.path} className="hover:bg-gray-50">
                        <td className="px-4 py-2 font-mono">{route.path}</td>
                        <td className="px-4 py-2 text-gray-600 font-mono text-xs">{route.file}</td>
                        <td className="px-4 py-2 text-gray-600">{route.description}</td>
                        <td className="px-4 py-2">
                          <Link href={linkPath} className="text-blue-600 hover:underline">
                            Visit →
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Reference */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Quick Reference</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white p-3 rounded border">
            <code className="text-blue-600">page.tsx</code>
            <p className="text-gray-600 mt-1">Makes a route accessible (required)</p>
          </div>
          <div className="bg-white p-3 rounded border">
            <code className="text-blue-600">layout.tsx</code>
            <p className="text-gray-600 mt-1">Wraps pages with shared UI</p>
          </div>
          <div className="bg-white p-3 rounded border">
            <code className="text-blue-600">[param]</code>
            <p className="text-gray-600 mt-1">Dynamic route (single segment)</p>
          </div>
          <div className="bg-white p-3 rounded border">
            <code className="text-blue-600">[...param]</code>
            <p className="text-gray-600 mt-1">Catch-all route (multiple segments)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
