/*
  CONTACT PAGE - app/contact/page.tsx

  Another simple page demonstrating basic routing.

  Key Concept:
  - Same pattern as /about
  - Folder name = URL segment

  File Location: app/contact/page.tsx
  Route: /contact
*/

export default function ContactPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Basic Pages</p>
        <p className="text-blue-700 mt-1">
          This page is rendered from <code className="bg-blue-100 px-1 rounded">app/contact/page.tsx</code>
        </p>
      </div>

      <p className="page-description">
        This is a simple contact page. In a real application, you might have
        a contact form here. For this routing demo, we&apos;re keeping it simple!
      </p>

      <div className="border rounded-lg p-6 bg-white">
        <h2 className="text-lg font-semibold mb-4">Get in Touch</h2>

        <div className="space-y-3 text-gray-600">
          <p>
            <span className="font-medium">Project:</span> File-Based Routing Explorer
          </p>
          <p>
            <span className="font-medium">Part of:</span> The Apex Room Fundamentals Series
          </p>
          <p>
            <span className="font-medium">Purpose:</span> Educational routing demonstration
          </p>
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <p className="text-gray-600">
          <strong>Note:</strong> This page follows the same routing pattern as /about.
          Both are &quot;sibling&quot; routes at the same level in the URL hierarchy.
        </p>
      </div>
    </div>
  );
}
