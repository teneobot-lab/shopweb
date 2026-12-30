import { payments } from "../data/config";
import PayInfo from "./PayInfo";

export default function Payments({ toast }: { toast: (m: string) => void }) {
  return (
    <section id="bayar">
      <h2>Pembayaran</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {payments.map((p) => (
          <div key={p.id} className="sticker p-4"><h3 className="mb-2 font-display text-xl text-candy">{p.label}</h3><PayInfo pay={p} toast={toast} /></div>
        ))}
      </div>
      <p className="mt-6 text-sm font-bold">Tanyakan stok ke admin sebelum transfer, lalu kirim bukti bayar di WhatsApp. Pembayaran dicek manual oleh admin.</p>
    </section>
  );
}
