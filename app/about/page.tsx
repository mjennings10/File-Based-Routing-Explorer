/*
  ABOUT PAGE - app/about/page.tsx

  A simple nested page demonstrating basic routing.

  Key Concept:
  - Creating a folder creates a route segment
  - app/about/page.tsx = "/about"
  - The folder name becomes the URL path

  File Location: app/about/page.tsx
  Route: /about
*/

export default function AboutPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">About This Project</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Basic Pages</p>
        <p className="text-blue-700 mt-1">
          This page exists because there is a <code className="bg-blue-100 px-1 rounded">page.tsx</code> file
          inside the <code className="bg-blue-100 px-1 rounded">app/about/</code> folder.
        </p>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-3">How Basic Routing Works</h2>

      <p className="mb-4">
        In Next.js App Router, the folder structure inside <code className="bg-gray-200 px-1 rounded">/app</code> directly
        maps to URL routes:
      </p>

      <div className="code-block mb-6">
        <pre>{`app/
├── page.tsx        → /
├── about/
│   └── page.tsx    → /about  ← You are here!
└── contact/
    └── page.tsx    → /contact`}</pre>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-3">What You&apos;re Learning</h2>

      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>Each folder inside <code className="bg-gray-200 px-1 rounded">app/</code> creates a route segment</li>
        <li>A <code className="bg-gray-200 px-1 rounded">page.tsx</code> file makes that route accessible</li>
        <li>Folder names become URL paths (about folder = /about URL)</li>
        <li>This is called &quot;file-based routing&quot; or &quot;file-system routing&quot;</li>
      </ul>

      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="font-semibold text-green-800">Try It Yourself!</p>
        <p className="text-green-700 mt-1">
          Create a new folder inside <code className="bg-green-100 px-1 rounded">app/</code> called
          <code className="bg-green-100 px-1 rounded">test</code>, add a <code className="bg-green-100 px-1 rounded">page.tsx</code> file,
          and visit /test in your browser!
        </p>
      </div>
    </div>
  );
}
