import { motion } from "framer-motion";
import { Gem } from "lucide-react";
import { packages, type RobuxPackage } from "../data/config";
import { rupiah } from "../utils/order";

export default function Catalog({ onBuy }: { onBuy: (p: RobuxPackage) => void }) {
  return (
    <section id="paket">
      <h2>Daftar Robux</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {packages.map((p) => (
          <motion.article key={p.id} whileHover={{ y: -6, rotate: -1 }}
            className="flex flex-col items-center rounded-3xl bg-gradient-to-b from-sky2 to-petal p-4 text-center shadow-lg shadow-lilac">
            <span className="h-6 text-xs font-extrabold text-candy">{p.badge}</span>
            <Gem size={40} className="my-2 text-violet-600" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold">{p.robux.toLocaleString("id-ID")}</h3>
            <p className="text-sm">Robux</p>
            <p className="my-2 font-extrabold">{rupiah(p.price)}</p>
            <button className="btn-main w-full px-2" disabled={!p.available} onClick={() => onBuy(p)}>
              {p.available ? "Beli Sekarang" : "Habis"}
            </button>
          </motion.article>
        ))}
      </div>
      <p className="mt-4 text-sm">Harga di atas masih contoh. Konfirmasi harga dan stok ke admin.</p>
    </section>
  );
}
