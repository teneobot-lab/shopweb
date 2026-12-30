// SEMUA pengaturan toko ada di file ini.
export interface RobuxPackage {
  id: string;
  robux: number;
  price: number;
  badge?: "BEST SELLER" | "HEMAT";
  available: boolean;
}

export const store = {
  name: "RbxKawaii",
  whatsapp: "6285726576182",
  description: "Toko pemesanan Robux yang lucu dan ramah. Order dicek langsung oleh admin.",
  instagram: "",
  tiktok: "https://www.tiktok.com/@akubisajelasinkok",
};

export const deliveryMethods = ["Gift Card Roblox resmi (kode digital)"];

export const packages: RobuxPackage[] = [
  { id: "r100", robux: 100, price: 18000, available: true },
  { id: "r250", robux: 250, price: 42000, available: true },
  { id: "r500", robux: 500, price: 80000, badge: "BEST SELLER", available: true },
  { id: "r1000", robux: 1000, price: 155000, badge: "HEMAT", available: true },
  { id: "r2000", robux: 2000, price: 300000, available: true },
  { id: "r5000", robux: 5000, price: 740000, badge: "HEMAT", available: true },
];

// Upload QRIS milik toko ke public/qris.webp, lalu gunakan path /qris.webp.
export interface Payment { id: string; label: string; number: string; holder: string; image: string }

export const payments: Payment[] = [
  { id: "qris", label: "QRIS", number: "", holder: "SAHRUL ARI SETIAWAN", image: "/qris.webp" },
  { id: "dana", label: "DANA", number: "085726576182", holder: "SAHRUL ARI SETIAWAN", image: "" },
  { id: "gopay", label: "GoPay", number: "085726576182", holder: "SAHRUL ARI SETIAWAN", image: "" },
  { id: "shopeepay", label: "ShopeePay", number: "085726576182", holder: "SAHRUL ARI SETIAWAN", image: "" },
  { id: "bca", label: "Transfer Bank BCA", number: "2521617049", holder: "SAHRUL ARI SETIAWAN", image: "" },
];
