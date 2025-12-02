import Link from "next/link";

/*
  PRODUCTS LIST PAGE - app/products/page.tsx

  The main products page showing a list of products.
  Each product links to a dynamic route: /products/[id]

  Key Concept:
  - This is a static route: /products
  - It links to dynamic routes: /products/1, /products/2, etc.
  - The [id] folder handles those dynamic segments

  File Location: app/products/page.tsx
  Route: /products
*/

// Sample product data (in a real app, this might come from an API or database)
const products = [
  { id: 1, name: "Routing Handbook", price: 29.99 },
  { id: 2, name: "Next.js Mastery Course", price: 49.99 },
  { id: 3, name: "React Fundamentals Guide", price: 19.99 },
  { id: 42, name: "The Answer to Everything", price: 42.00 },
];

export default function ProductsPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">Products</h1>

      <div className="info-box">
        <p className="font-semibold text-blue-800">Routing Concept: Dynamic Routes</p>
        <p className="text-blue-700 mt-1">
          Click on a product to see dynamic routing in action! Each product page uses
          <code className="bg-blue-100 px-1 rounded">app/products/[id]/page.tsx</code>
        </p>
      </div>

      <p className="page-description">
        This page lists all products. Each product links to a <strong>dynamic route</strong>.
      </p>

      {/* Product Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="block border rounded-lg p-4 hover:shadow-md hover:border-blue-300 transition-all"
          >
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price.toFixed(2)}</p>
            <p className="text-sm text-blue-600 mt-2">
              View Details → /products/{product.id}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">How Dynamic Routes Work</h3>
        <div className="code-block text-xs">
          <pre>{`app/
└── products/
    ├── page.tsx       → /products (You are here!)
    └── [id]/
        └── page.tsx   → /products/1, /products/2, etc.

The [id] folder name with brackets creates a dynamic segment.
Any value can go in place of [id] in the URL!`}</pre>
        </div>
      </div>

      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="font-semibold text-yellow-800">Try It!</p>
        <p className="text-yellow-700 mt-1">
          Try visiting <code className="bg-yellow-100 px-1 rounded">/products/999</code> or
          <code className="bg-yellow-100 px-1 rounded">/products/hello</code> -
          the dynamic route will capture any value!
        </p>
      </div>
    </div>
  );
}
