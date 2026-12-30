import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { deliveryMethods, packages, payments, type RobuxPackage } from "../data/config";
import { orderMessage, rupiah, type Order } from "../utils/order";
import PayInfo from "./PayInfo";
import WaButton from "./WaButton";

interface Props { initial: RobuxPackage; onClose: () => void; toast: (m: string) => void }

export default function OrderModal({ initial, onClose, toast }: Props) {
  const [id, setId] = useState(initial.id);
  const [username, setUsername] = useState("");
  const [link, setLink] = useState("");
  const [method, setMethod] = useState(deliveryMethods[0]);
  const [payId, setPayId] = useState(payments[0].id);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onClose]);

  const pkg = packages.find((p) => p.id === id && p.available);
  const pay = payments.find((p) => p.id === payId) ?? payments[0];
  const order: Order = {
    payment: pay.label,
    username: username.trim(), link: link.trim(), note: note.trim(), method,
    packageName: pkg ? `${pkg.robux.toLocaleString("id-ID")} Robux` : "",
    price: pkg ? rupiah(pkg.price) : "",
  };

  const review = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[A-Za-z0-9_]{3,20}$/.test(order.username)) return setError("Username harus 3–20 karakter: huruf, angka, atau garis bawah.");
    if (!pkg) return setError("Pilih paket yang tersedia.");
    setError("");
    setConfirm(true);
  };

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-plum/60 md:items-center" onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label="Form order" initial={{ y: 60 }} animate={{ y: 0 }}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 md:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 text-2xl">{confirm ? "Cek pesananmu" : "Form order"}</h2>
          <button className="btn-soft w-11 px-0" onClick={onClose} aria-label="Tutup"><X size={20} /></button>
        </div>
        {!confirm ? (
          <form onSubmit={review} noValidate className="grid gap-3 text-sm font-bold">
            <label>Username Roblox<input autoFocus className="field" value={username} maxLength={20} onChange={(e) => setUsername(e.target.value)} /></label>
            <label>Link profil (opsional)<input type="url" className="field" value={link} maxLength={200} onChange={(e) => setLink(e.target.value)} /></label>
            <label>Paket Robux
              <select className="field" value={id} onChange={(e) => setId(e.target.value)}>
                {packages.filter((p) => p.available).map((p) => <option key={p.id} value={p.id}>{p.robux.toLocaleString("id-ID")} Robux</option>)}
              </select>
            </label>
            <p>Harga: <span className="text-candy">{order.price}</span></p>
            <label>Metode pengiriman
              <select className="field" value={method} onChange={(e) => setMethod(e.target.value)}>
                {deliveryMethods.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label>Pembayaran
              <select className="field" value={payId} onChange={(e) => setPayId(e.target.value)}>
                {payments.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </label>
            <label>Catatan (opsional)<textarea className="field" value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} /></label>
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <p className="font-normal">Jangan tulis password, cookie, atau token akunmu di mana pun.</p>
            <button className="btn-main" type="submit">Lihat ringkasan</button>
          </form>
        ) : (
          <div>
            <pre className="whitespace-pre-wrap break-words rounded-2xl bg-sky2 p-4 font-sans text-sm">{orderMessage(order)}</pre>
            <div className="my-3 rounded-2xl border-2 border-candy p-3"><p className="font-extrabold">{pay.label}: {order.price}</p><PayInfo pay={pay} toast={toast} /></div>
            <p className="my-3 text-sm">Tanyakan stok sebelum transfer, lalu lampirkan bukti bayar di chat. Pesanan belum dibayar atau diproses sampai admin mengonfirmasi.</p>
            <div className="flex gap-3">
              <button className="btn-soft flex-1" onClick={() => setConfirm(false)}>Ubah</button>
              <WaButton className="btn-main flex-1" text={orderMessage(order)} onError={toast}
                onSent={() => { toast("WhatsApp dibuka. Tekan Kirim di sana."); onClose(); }}>Buka WhatsApp</WaButton>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
