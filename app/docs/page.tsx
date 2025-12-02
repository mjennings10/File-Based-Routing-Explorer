import Link from "next/link";

/*
  DOCS INDEX PAGE - app/docs/page.tsx

  The main docs page that links to various documentation sections.
  Sub-pages use catch-all routes to handle any depth of nesting.

  Key Concept:
  - This is the index page for /docs
  - Deeper routes like /docs/getting-started/installation use [...slug]
  - Catch-all routes can match multiple URL segments!

  File Location: app/docs/page.tsx
  Route: /docs
*/

// Sample documentation structure
const docSections = [
  {
    title: "Getting Started",
    links: [
      { href: "/docs/getting-started", label: "Introduction" },
      { href: "/docs/getting-started/installation", label: "Installation" },
      { href: "/docs/getting-started/quick-start", label: "Quick Start" },
    ],
  },
  {
    title: "Routing",
    links: [
      { href: "/docs/routing", label: "Overview" },
      { href: "/docs/routing/pages", label: "Pages" },
      { href: "/docs/routing/layouts", label: "Layouts" },
      { href: "/docs/routing/dynamic-routes", label: "Dynamic Routes" },
    ],
  },
  {
    title: "Advanced",
    links: [
      { href: "/docs/advanced/catch-all", label: "Catch-All Routes" },
      { href: "/docs/advanced/nested/deep/example", label: "Deep Nesting Example" },
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Documentation</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Catch-All Routes</p>
        <p className="text-blue-700 mt-1">
          Click any link below to see catch-all routing in action!
          <code className="bg-blue-100 px-1 ml-1 rounded">app/docs/[...slug]/page.tsx</code> handles ALL sub-paths.
        </p>
      </div>

      <p className="page-description">
        This documentation uses <strong>catch-all routes</strong> to handle any URL depth under /docs.
      </p>

      {/* Documentation Sections */}
      <div className="space-y-6">
        {docSections.map((section) => (
          <div key={section.title} className="border rounded-lg overflow-hidden">
            <h2 className="bg-gray-100 px-4 py-3 font-semibold">{section.title}</h2>
            <ul className="divide-y">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors"
                  >
                    <span className="text-blue-600">{link.label}</span>
                    <span className="text-gray-400 text-sm ml-2">{link.href}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">How Catch-All Routes Work</h3>
        <div className="code-block text-xs">
          <pre>{`app/
└── docs/
    ├── page.tsx           → /docs (You are here!)
    └── [...slug]/
        └── page.tsx       → /docs/*, /docs/*/*, etc.

The [...slug] syntax (with three dots) creates a catch-all route.
It matches ANY number of URL segments:

/docs/getting-started           → slug = ["getting-started"]
/docs/routing/pages             → slug = ["routing", "pages"]
/docs/advanced/nested/deep/path → slug = ["advanced", "nested", "deep", "path"]`}</pre>
        </div>
      </div>

      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="font-semibold text-yellow-800">Try It!</p>
        <p className="text-yellow-700 mt-1">
          Make up any URL like <code className="bg-yellow-100 px-1 rounded">/docs/anything/you/want/here</code> -
          the catch-all route will handle it!
        </p>
      </div>
    </div>
  );
}
