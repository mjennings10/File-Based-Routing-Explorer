import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

/*
  ROOT LAYOUT - app/layout.tsx

  This is the ROOT layout that wraps EVERY page in your application.

  Key Concepts:
  - This file is REQUIRED in the app directory
  - It must contain <html> and <body> tags
  - All pages are rendered as children of this layout
  - This is perfect for site-wide elements like navigation, footers, etc.

  File Location: app/layout.tsx
  Applies To: ALL routes in the application
*/

export const metadata: Metadata = {
  title: "File-Based Routing Explorer",
  description: "Learn Next.js App Router file-based routing concepts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navigation appears on every page because it's in the root layout */}
        <Navigation />

        {/* Main content area - each page renders here */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer appears on every page */}
        <footer className="bg-gray-100 border-t mt-12 py-6">
          <div className="max-w-4xl mx-auto px-6 text-center text-gray-500 text-sm">
            <p>File-Based Routing Explorer - A Fundamentals Series Project</p>
            <p className="mt-1">Built for learning Next.js App Router concepts</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
