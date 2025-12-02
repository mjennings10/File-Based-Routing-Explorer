/*
  PROFILE PAGE - app/dashboard/profile/page.tsx

  Another nested page inside /dashboard.

  Key Concept:
  - Same pattern as settings
  - Shares the dashboard layout
  - Demonstrates sibling routes

  File Location: app/dashboard/profile/page.tsx
  Route: /dashboard/profile
*/

export default function ProfilePage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Profile</h2>

      <p className="text-gray-600 mb-6">
        This page is rendered from
        <code className="bg-gray-200 px-1 mx-1 rounded">app/dashboard/profile/page.tsx</code>
      </p>

      <div className="flex items-start space-x-4 mb-6">
        {/* Avatar placeholder */}
        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-2xl font-bold">
          U
        </div>
        <div>
          <h3 className="text-lg font-semibold">Demo User</h3>
          <p className="text-gray-600">demo@example.com</p>
          <p className="text-sm text-gray-500 mt-1">
            Learning Next.js routing!
          </p>
        </div>
      </div>

      <div className="border rounded-lg divide-y">
        <div className="p-4">
          <span className="text-gray-500 text-sm">Location</span>
          <p className="font-medium">San Francisco, CA</p>
        </div>
        <div className="p-4">
          <span className="text-gray-500 text-sm">Member Since</span>
          <p className="font-medium">January 2024</p>
        </div>
        <div className="p-4">
          <span className="text-gray-500 text-sm">Routing Level</span>
          <p className="font-medium">Beginner (Learning!)</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <p className="text-green-700 text-sm">
          <strong>Route Hierarchy:</strong> Home → Dashboard → Profile
          <br />
          <span className="text-xs">
            Both /dashboard/settings and /dashboard/profile are &quot;siblings&quot; -
            they share the same parent layout!
          </span>
        </p>
      </div>
    </div>
  );
}
