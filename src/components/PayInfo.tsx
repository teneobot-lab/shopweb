import type { Payment } from "../data/config";

export default function PayInfo({ pay, toast }: { pay: Payment; toast: (m: string) => void }) {
  if (!pay.number && !pay.image) return <p className="text-sm">Data {pay.label} belum diisi. Minta ke admin lewat WhatsApp.</p>;
  return (
    <div className="text-sm">
      {pay.image && <img src={pay.image} alt={`Kode ${pay.label}`} className="mx-auto my-2 w-56" />}
      {pay.holder && <p>Atas nama: <b>{pay.holder}</b></p>}
      {pay.number && (
        <p className="flex items-center justify-between gap-2"><b className="text-lg">{pay.number}</b>
          <button type="button" className="btn-soft" onClick={() => navigator.clipboard.writeText(pay.number).then(() => toast("Nomor disalin"), () => toast("Gagal menyalin, salin manual"))}>Salin</button>
        </p>
      )}
    </div>
  );
}
