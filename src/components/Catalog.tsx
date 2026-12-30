import { motion } from "framer-motion";
import { packages, type RobuxPackage } from "../data/config";
import { rupiah } from "../utils/order";

export default function Catalog({ onBuy }: { onBuy: (p: RobuxPackage) => void }) {
  return (
    <section id="paket">
      <h2>Daftar Robux</h2>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {packages.map((p, i) => (
          <motion.article key={p.id} whileHover={{ y: -6, rotate: -1 }} className="sticker flex flex-col overflow-hidden text-center">
            <span className="h-8 bg-candy py-1 text-sm font-extrabold text-white">{p.badge ?? "Robux"}</span>
            <div className="bg-plum p-3 text-white">
              <img src={i % 2 ? "/keren.webp" : "/tawa.webp"} alt="" className="mx-auto h-20 object-contain" />
              <h3 className="font-display text-3xl">{p.robux.toLocaleString("id-ID")}</h3>
              <p className="text-sm">Robux</p>
            </div>
            <div className="p-3">
              <p className="mb-2 font-display text-xl text-candy">{rupiah(p.price)}</p>
              <button className="btn-main w-full px-2" disabled={!p.available} onClick={() => onBuy(p)}>{p.available ? "Beli Sekarang" : "Habis"}</button>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-4 text-sm">Harga di atas masih contoh. Konfirmasi harga dan stok ke admin.</p>
    </section>
  );
}
