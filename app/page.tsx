import Link from "next/link";

/*
  HOME PAGE - app/page.tsx

  This is the root page of your application, accessible at "/"

  Key Concept:
  - page.tsx files define the UI for a route
  - app/page.tsx = "/" (root route)
  - app/about/page.tsx = "/about"
  - The file MUST be named "page.tsx" (or .js, .jsx)

  File Location: app/page.tsx
  Route: /
*/

export default function HomePage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Welcome to the Routing Explorer!</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">What is this?</p>
        <p className="text-blue-700 mt-1">
          This is an interactive playground to learn how Next.js App Router
          file-based routing works. Explore the navigation to see different
          routing patterns in action!
        </p>
      </div>

      <p className="page-description">
        This page is rendered from <code className="bg-gray-200 px-2 py-1 rounded">app/page.tsx</code>
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-4">Routing Concepts Demonstrated:</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Basic Pages */}
        <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Basic Pages</h3>
          <p className="text-gray-600 text-sm mt-1">
            Simple routes like /about and /contact
          </p>
          <div className="mt-2 space-x-2">
            <Link href="/about" className="nav-link text-sm">About</Link>
            <Link href="/contact" className="nav-link text-sm">Contact</Link>
          </div>
        </div>

        {/* Nested Routes */}
        <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Nested Routes</h3>
          <p className="text-gray-600 text-sm mt-1">
            Routes inside routes: /dashboard/*
          </p>
          <div className="mt-2">
            <Link href="/dashboard" className="nav-link text-sm">Dashboard</Link>
          </div>
        </div>

        {/* Dynamic Routes */}
        <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Dynamic Routes</h3>
          <p className="text-gray-600 text-sm mt-1">
            URL parameters: /products/[id]
          </p>
          <div className="mt-2">
            <Link href="/products" className="nav-link text-sm">Products</Link>
          </div>
        </div>

        {/* Catch-All Routes */}
        <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
          <h3 className="font-semibold text-lg">Catch-All Routes</h3>
          <p className="text-gray-600 text-sm mt-1">
            Flexible paths: /docs/[...slug]
          </p>
          <div className="mt-2">
            <Link href="/docs" className="nav-link text-sm">Docs</Link>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="font-semibold text-yellow-800">Pro Tip</p>
        <p className="text-yellow-700 mt-1">
          Visit the <Link href="/routes" className="underline font-medium">Routes Map</Link> to
          see all available routes and the folder structure that creates them!
        </p>
      </div>
    </div>
  );
}
