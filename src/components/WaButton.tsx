import type { ReactNode } from "react";
import { store } from "../data/config";
import { isWaReady, waUrl } from "../utils/order";

interface Props { children: ReactNode; className: string; onError: (m: string) => void; text?: string; label?: string; onSent?: () => void }

export default function WaButton({ children, className, onError, text, label, onSent }: Props) {
  return (
    <a className={className} aria-label={label} target="_blank" rel="noopener noreferrer"
      href={waUrl(text ?? `Halo Admin ${store.name}, saya mau tanya.`)}
      onClick={(e) => {
        if (!isWaReady) { e.preventDefault(); onError("Nomor WhatsApp admin belum diatur di src/data/config.ts"); return; }
        onSent?.();
      }}>
      {children}
    </a>
  );
}
