import Link from "next/link";

/*
  NESTED LAYOUT - app/dashboard/layout.tsx

  This is a NESTED LAYOUT that only applies to routes inside /dashboard/*

  Key Concepts:
  - Layouts can be nested inside other layouts
  - This layout wraps all pages in /dashboard, /dashboard/settings, /dashboard/profile
  - The root layout (app/layout.tsx) still applies - layouts compose together
  - Great for creating sub-navigation or shared UI for a section

  File Location: app/dashboard/layout.tsx
  Applies To: /dashboard, /dashboard/settings, /dashboard/profile, etc.
*/

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="page-title">Dashboard</h1>

        <div className="info-box">
          <p className="font-semibold text-blue-800">Routing Concept: Nested Layouts</p>
          <p className="text-blue-700 mt-1">
            This sidebar and header come from <code className="bg-blue-100 px-1 rounded">app/dashboard/layout.tsx</code>.
            It wraps all pages inside the /dashboard route!
          </p>
        </div>
      </div>

      {/* Dashboard with sidebar layout */}
      <div className="flex gap-6">
        {/* Sidebar Navigation - Only visible in dashboard pages */}
        <aside className="w-48 flex-shrink-0">
          <nav className="bg-gray-100 rounded-lg p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-3">
              Dashboard Menu
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 rounded text-sm hover:bg-gray-200 transition-colors"
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/profile"
                  className="block px-3 py-2 rounded text-sm hover:bg-gray-200 transition-colors"
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/settings"
                  className="block px-3 py-2 rounded text-sm hover:bg-gray-200 transition-colors"
                >
                  Settings
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-4 p-3 bg-yellow-50 rounded-lg text-xs text-yellow-700">
            This sidebar only appears on /dashboard/* routes because it&apos;s in the dashboard layout!
          </div>
        </aside>

        {/* Main Content - Different for each dashboard page */}
        <div className="flex-1 bg-white rounded-lg border p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
