import Link from "next/link";

/*
  DYNAMIC PRODUCT PAGE - app/products/[id]/page.tsx

  This page handles ANY URL matching /products/[something]

  Key Concepts:
  - [id] in the folder name creates a dynamic route segment
  - The value of [id] is passed to the page as a param
  - /products/1 → params.id = "1"
  - /products/hello → params.id = "hello"
  - The brackets [] tell Next.js this is a dynamic segment

  File Location: app/products/[id]/page.tsx
  Route: /products/:id (where :id can be any value)
*/

// Sample product data (same as products page for demo purposes)
const products: Record<string, { name: string; price: number; description: string }> = {
  "1": { name: "Routing Handbook", price: 29.99, description: "Master file-based routing in Next.js" },
  "2": { name: "Next.js Mastery Course", price: 49.99, description: "Complete guide to Next.js development" },
  "3": { name: "React Fundamentals Guide", price: 19.99, description: "Learn React from the ground up" },
  "42": { name: "The Answer to Everything", price: 42.00, description: "The ultimate answer" },
};

// In Next.js App Router, dynamic route params come through the params prop
// The params object is now a Promise in Next.js 15+
type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  // Await the params Promise to get the id
  const { id } = await params;

  // Look up the product (in a real app, this would be a database call)
  const product = products[id];

  return (
    <div className="page-container">
      <Link href="/products" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Products
      </Link>

      <h1 className="page-title">Product Details</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Dynamic Routes</p>
        <p className="text-blue-700 mt-1">
          This page captures the URL parameter <code className="bg-blue-100 px-1 rounded">id = &quot;{id}&quot;</code> from the URL
          <code className="bg-blue-100 px-1 ml-1 rounded">/products/{id}</code>
        </p>
      </div>

      {product ? (
        // Product found - show details
        <div className="bg-white border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-3xl font-bold text-green-600">${product.price.toFixed(2)}</p>

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
            Add to Cart (Demo Only)
          </button>
        </div>
      ) : (
        // Product not found - show message
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-orange-800 mb-2">Product Not Found</h2>
          <p className="text-orange-700">
            No product exists with ID &quot;{id}&quot;, but the route still works!
          </p>
          <p className="text-orange-600 mt-2 text-sm">
            This demonstrates that dynamic routes capture <em>any</em> value -
            you decide how to handle it in your code.
          </p>
        </div>
      )}

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">Understanding Dynamic Segments</h3>
        <div className="code-block text-xs">
          <pre>{`// File: app/products/[id]/page.tsx

// The [id] folder creates a dynamic segment
// The params prop contains the captured value

export default async function Page({ params }) {
  const { id } = await params;  // id = "${id}"
  // Use the id to fetch data, look up info, etc.
}

// URL Examples:
// /products/1     → params.id = "1"
// /products/42    → params.id = "42"
// /products/hello → params.id = "hello"`}</pre>
        </div>
      </div>

      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="font-semibold text-green-800">Key Takeaway</p>
        <p className="text-green-700 mt-1">
          The <code className="bg-green-100 px-1 rounded">[id]</code> syntax creates a &quot;wildcard&quot;
          that matches any single URL segment. The matched value is available in your page!
        </p>
      </div>
    </div>
  );
}
