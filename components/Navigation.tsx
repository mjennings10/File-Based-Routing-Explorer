"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/*
  NAVIGATION COMPONENT - components/Navigation.tsx

  This component demonstrates using the Next.js <Link> component for client-side navigation.

  Key Concepts:
  - <Link> provides client-side navigation (no full page reload)
  - It prefetches linked pages for faster navigation
  - usePathname() hook gives us the current URL path
  - "use client" is needed because we use hooks (usePathname)

  Why use <Link> instead of <a>?
  - Faster navigation (no full page reload)
  - Maintains React state between pages
  - Automatic code splitting and prefetching
*/

// Navigation items - each maps to a route in our app
const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/products", label: "Products" },
  { href: "/docs", label: "Docs" },
  { href: "/routes", label: "Routes Map" },
];

export default function Navigation() {
  // usePathname returns the current URL path
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <Link href="/" className="font-bold text-lg text-gray-900">
            Routing Explorer
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              // Check if this nav item is currently active
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
