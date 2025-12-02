/*
  SETTINGS PAGE - app/dashboard/settings/page.tsx

  A nested page inside /dashboard demonstrating nested routing.

  Key Concept:
  - This page is nested inside dashboard/
  - It inherits the dashboard layout (sidebar appears)
  - URL: /dashboard/settings

  File Location: app/dashboard/settings/page.tsx
  Route: /dashboard/settings
*/

export default function SettingsPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Settings</h2>

      <p className="text-gray-600 mb-6">
        This page is rendered from
        <code className="bg-gray-200 px-1 mx-1 rounded">app/dashboard/settings/page.tsx</code>
      </p>

      <div className="space-y-4">
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Notification Settings</h3>
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" defaultChecked />
            <span className="text-sm">Email notifications</span>
          </label>
        </div>

        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Privacy Settings</h3>
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="rounded" />
            <span className="text-sm">Show profile publicly</span>
          </label>
        </div>
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg">
        <p className="text-purple-700 text-sm">
          <strong>Notice:</strong> The sidebar on the left comes from
          <code className="bg-purple-100 px-1 rounded">dashboard/layout.tsx</code> -
          it&apos;s shared across all dashboard pages!
        </p>
      </div>
    </div>
  );
}
