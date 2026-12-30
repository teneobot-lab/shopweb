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
  whatsapp: "628XXXXXXXXXX", // ganti: format 62..., tanpa + atau spasi
  description: "Toko pemesanan Robux yang lucu dan ramah. Order dicek langsung oleh admin.",
  instagram: "", // isi URL lengkap, kosongkan jika tidak ada
  tiktok: "",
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
