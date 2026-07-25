export interface Product {
  id: string;
  name: string;
  oem: string;
  price: number;
  currency: string;
  delivery: string;
  inStock: boolean;
  category: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Brake Pad Set — Ceramic",
    oem: "BPS-4401-C",
    price: 2499,
    currency: "₹",
    delivery: "2-4 hrs",
    inStock: true,
    category: "Brakes",
    image: "/images/products/brake-pads.jpg",
  },
  {
    id: "p2",
    name: "Oil Filter — Premium",
    oem: "OF-8829-P",
    price: 599,
    currency: "₹",
    delivery: "1-2 hrs",
    inStock: true,
    category: "Filters",
    image: "/images/products/oil-filter.jpg",
  },
  {
    id: "p3",
    name: "Spark Plug Set Iridium",
    oem: "SP-6614-I",
    price: 1899,
    currency: "₹",
    delivery: "3-5 hrs",
    inStock: true,
    category: "Electrical",
    image: "/images/products/spark-plugs.jpg",
  },
  {
    id: "p4",
    name: "Battery — 12V 60Ah",
    oem: "BT-560-12V",
    price: 5499,
    currency: "₹",
    delivery: "2-3 hrs",
    inStock: true,
    category: "Electrical",
    image: "/images/products/battery.jpg",
  },
  {
    id: "p5",
    name: "Shock Absorber Set",
    oem: "SA-4022-R",
    price: 8999,
    currency: "₹",
    delivery: "4-6 hrs",
    inStock: false,
    category: "Suspension",
    image: "/images/products/shock-absorbers.jpg",
  },
  {
    id: "p6",
    name: "Air Filter — High Flow",
    oem: "AF-7712-H",
    price: 1299,
    currency: "₹",
    delivery: "1-2 hrs",
    inStock: true,
    category: "Filters",
    image: "/images/products/air-filter.jpg",
  },
  {
    id: "p7",
    name: "Timing Belt Kit",
    oem: "TB-3309-K",
    price: 4499,
    currency: "₹",
    delivery: "5-8 hrs",
    inStock: true,
    category: "Engine",
    image: "/images/products/timing-belt.jpg",
  },
  {
    id: "p8",
    name: "Wiper Blade Set",
    oem: "WB-2211-S",
    price: 799,
    currency: "₹",
    delivery: "1 hr",
    inStock: true,
    category: "Accessories",
    image: "/images/products/wiper-blades.jpg",
  },
  {
    id: "p9",
    name: "Headlight Assembly — LED",
    oem: "HL-9080-L",
    price: 6999,
    currency: "₹",
    delivery: "3-5 hrs",
    inStock: true,
    category: "Electrical",
    image: "/images/products/headlight.jpg",
  },
  {
    id: "p10",
    name: "Radiator Coolant 5L",
    oem: "RC-5500-C",
    price: 1499,
    currency: "₹",
    delivery: "2 hrs",
    inStock: true,
    category: "Engine",
    image: "/images/products/coolant.jpg",
  },
];
