/*
  DASHBOARD PAGE - app/dashboard/page.tsx

  The main dashboard page (index page for /dashboard)

  Key Concept:
  - This is the "index" page for the /dashboard route
  - It's wrapped by dashboard/layout.tsx
  - Sibling pages (settings, profile) share the same layout

  File Location: app/dashboard/page.tsx
  Route: /dashboard
*/

export default function DashboardPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dashboard Overview</h2>

      <p className="text-gray-600 mb-6">
        Welcome to the dashboard! This page is rendered from
        <code className="bg-gray-200 px-1 mx-1 rounded">app/dashboard/page.tsx</code>
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800">Active Users</h3>
          <p className="text-2xl font-bold text-blue-600">1,234</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <h3 className="font-semibold text-green-800">Revenue</h3>
          <p className="text-2xl font-bold text-green-600">$5,678</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">Understanding Nested Routes</h3>
        <div className="code-block text-xs">
          <pre>{`app/
└── dashboard/
    ├── layout.tsx    → Shared layout (sidebar)
    ├── page.tsx      → /dashboard (You are here!)
    ├── settings/
    │   └── page.tsx  → /dashboard/settings
    └── profile/
        └── page.tsx  → /dashboard/profile`}</pre>
        </div>
      </div>
    </div>
  );
}
