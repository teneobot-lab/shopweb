import { store } from "../data/config";

export interface Order {
  username: string;
  packageName: string;
  price: string;
  method: string;
  link: string;
  note: string;
  payment: string;
}

export const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const isWaReady = /^62\d{8,13}$/.test(store.whatsapp);

export const waUrl = (text: string) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`;

export const orderMessage = (o: Order) => `Halo Admin ${store.name}!

Saya ingin melakukan pemesanan Robux.

Username Roblox: ${o.username}
Paket: ${o.packageName}
Harga: ${o.price}
Metode pengiriman: ${o.method}
Pembayaran: ${o.payment}
Link profil: ${o.link || "-"}
Catatan: ${o.note || "-"}

Mohon konfirmasi pesanan dan informasi pembayaran.`;
