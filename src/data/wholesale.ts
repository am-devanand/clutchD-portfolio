export interface WholesaleTier {
  minQty: number;
  maxQty: number | null;
  discountPercent: number;
  label: string;
}

export const wholesaleTiers: WholesaleTier[] = [
  { minQty: 10, maxQty: 49, discountPercent: 15, label: "Starter" },
  { minQty: 50, maxQty: 199, discountPercent: 25, label: "Volume" },
  { minQty: 200, maxQty: null, discountPercent: 40, label: "Enterprise" },
];

export const wholesaleCategories = [
  { id: "brakes", label: "Brakes", retailPrice: 2499, wholesalePrice: 1874 },
  { id: "filters", label: "Filters", retailPrice: 599, wholesalePrice: 449 },
  { id: "electrical", label: "Electrical", retailPrice: 1899, wholesalePrice: 1424 },
  { id: "suspension", label: "Suspension", retailPrice: 8999, wholesalePrice: 6749 },
  { id: "engine", label: "Engine", retailPrice: 4499, wholesalePrice: 3374 },
];
