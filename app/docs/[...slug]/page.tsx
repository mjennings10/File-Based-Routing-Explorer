import Link from "next/link";

/*
  CATCH-ALL ROUTE - app/docs/[...slug]/page.tsx

  This page handles ANY URL that starts with /docs/ followed by one or more segments.

  Key Concepts:
  - [...slug] (with three dots) creates a "catch-all" route
  - It matches ANY depth: /docs/a, /docs/a/b, /docs/a/b/c/d/e, etc.
  - The slug param is an ARRAY of all matched segments
  - Different from [id] which only matches a single segment

  Examples:
  - /docs/intro           → slug = ["intro"]
  - /docs/guide/basics    → slug = ["guide", "basics"]
  - /docs/a/b/c/d         → slug = ["a", "b", "c", "d"]

  File Location: app/docs/[...slug]/page.tsx
  Route: /docs/* (any path after /docs/)
*/

type Props = {
  params: Promise<{ slug: string[] }>;
};

export default async function DocPage({ params }: Props) {
  // Await the params Promise to get the slug array
  const { slug } = await params;

  // Join the slug array to show the full path
  const fullPath = slug.join("/");

  // Create breadcrumb items from the slug
  const breadcrumbs = slug.map((segment, index) => ({
    label: segment.replace(/-/g, " "), // Convert dashes to spaces
    href: "/docs/" + slug.slice(0, index + 1).join("/"),
  }));

  return (
    <div className="page-container">
      {/* Breadcrumb Navigation */}
      <nav className="mb-4 text-sm">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/docs" className="text-blue-600 hover:underline">
              Docs
            </Link>
          </li>
          {breadcrumbs.map((crumb, index) => (
            <li key={crumb.href} className="flex items-center space-x-2">
              <span className="text-gray-400">/</span>
              {index === breadcrumbs.length - 1 ? (
                <span className="text-gray-600 capitalize">{crumb.label}</span>
              ) : (
                <Link href={crumb.href} className="text-blue-600 hover:underline capitalize">
                  {crumb.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <h1 className="page-title capitalize">{slug[slug.length - 1]?.replace(/-/g, " ") || "Documentation"}</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Catch-All Routes</p>
        <p className="text-blue-700 mt-1">
          This single page file handles the URL
          <code className="bg-blue-100 px-1 ml-1 rounded">/docs/{fullPath}</code>
        </p>
      </div>

      {/* Show the captured slug array */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Captured Route Parameters</h2>

        <div className="space-y-4">
          <div>
            <span className="text-gray-500 text-sm">Current URL:</span>
            <p className="font-mono text-lg">/docs/{fullPath}</p>
          </div>

          <div>
            <span className="text-gray-500 text-sm">slug parameter (array):</span>
            <div className="code-block mt-1">
              <pre>{JSON.stringify(slug, null, 2)}</pre>
            </div>
          </div>

          <div>
            <span className="text-gray-500 text-sm">Number of segments:</span>
            <p className="font-semibold">{slug.length}</p>
          </div>
        </div>
      </div>

      {/* Simulated documentation content */}
      <div className="prose max-w-none">
        <div className="bg-gray-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-2">Documentation Content Would Go Here</h2>
          <p className="text-gray-600">
            In a real documentation site, you would use the <code>slug</code> array to:
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-600 space-y-1">
            <li>Fetch the correct MDX/Markdown file</li>
            <li>Query a CMS for the right content</li>
            <li>Build navigation based on the path</li>
            <li>Show/hide relevant sidebar sections</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">Understanding [...slug]</h3>
        <div className="code-block text-xs">
          <pre>{`// File: app/docs/[...slug]/page.tsx

// The [...slug] catches ALL segments after /docs/
// slug is always an ARRAY

export default async function Page({ params }) {
  const { slug } = await params;
  // slug = ${JSON.stringify(slug)}
}

// Compare to [id] (single segment):
// [id]      → matches ONE segment  → params.id = "value"
// [...slug] → matches MANY segments → params.slug = ["a", "b", "c"]`}</pre>
        </div>
      </div>

      <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <p className="font-semibold text-purple-800">Optional Catch-All: [[...slug]]</p>
        <p className="text-purple-700 mt-1">
          Using double brackets <code className="bg-purple-100 px-1 rounded">[[...slug]]</code> makes
          the catch-all optional - it will also match the parent route (/docs).
          We use [...slug] here, so /docs needs its own page.tsx file.
        </p>
      </div>
    </div>
  );
}
