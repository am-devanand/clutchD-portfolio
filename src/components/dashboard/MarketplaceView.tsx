"use client";

import React, { useState } from "react";

interface MarketplaceViewProps {
  isActive?: boolean;
}

interface Product {
  name: string;
  price: string;
  vendor: string;
  category: string;
}

const CATEGORIES = ["All", "Engine", "Brakes", "Electrical", "Body"];

const PRODUCTS: Product[] = [
  { name: "Brake Pads", price: "\u20B92,499", vendor: "AutoParts", category: "Brakes" },
  { name: "Oil Filter", price: "\u20B9899", vendor: "PartsCo", category: "Engine" },
  { name: "Headlight", price: "\u20B94,999", vendor: "AutoParts", category: "Electrical" },
  { name: "Battery", price: "\u20B96,499", vendor: "PowerBattery", category: "Electrical" },
];

function PartIcon() {
  return (
    <svg
      className="h-8 w-8 text-slate-300"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4" />
      <path d="M12 19v4" />
      <path d="M4.22 4.22l2.83 2.83" />
      <path d="M16.95 16.95l2.83 2.83" />
      <path d="M1 12h4" />
      <path d="M19 12h4" />
      <path d="M4.22 19.78l2.83-2.83" />
      <path d="M16.95 7.05l2.83-2.83" />
    </svg>
  );
}

export default function MarketplaceView({
  isActive = false,
}: MarketplaceViewProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="flex h-full flex-col gap-3 p-4">
      {/* Search Bar */}
      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5">
        <svg
          className="h-4 w-4 flex-shrink-0 text-slate-400"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
            clipRule="evenodd"
          />
        </svg>
        <input
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          placeholder="Search parts..."
          aria-label="Search parts"
        />
      </div>

      {/* Category Filters */}
      <div
        className="flex gap-2 overflow-x-auto"
        role="tablist"
        aria-label="Product categories"
      >
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`flex-shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        <div className="grid grid-cols-2 gap-2">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-blue-200 hover:shadow-sm"
            >
              {/* Product Image Placeholder */}
              <div className="mb-2 flex h-20 items-center justify-center rounded-lg bg-slate-100">
                <PartIcon />
              </div>
              {/* Product Info */}
              <p className="truncate text-sm font-medium text-slate-900">
                {product.name}
              </p>
              <p className="text-sm font-medium text-blue-600">
                {product.price}
              </p>
              <p className="truncate text-xs text-slate-400">
                {product.vendor}
              </p>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-sm text-slate-400">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
