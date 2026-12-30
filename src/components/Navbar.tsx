import { MessageCircle } from "lucide-react";
import { store } from "../data/config";
import WaButton from "./WaButton";

const links = [["#home", "Home"], ["#paket", "Daftar Robux"], ["#cara", "Order"], ["#bayar", "Bayar"], ["#faq", "FAQ"]];

export default function Navbar({ onError }: { onError: (m: string) => void }) {
  return (
    <header className="sticky top-0 z-20 border-b border-lilac bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <a href="#home" className="font-display text-2xl font-bold text-candy">{store.name}</a>
        <WaButton className="btn-soft md:order-3" onError={onError}><MessageCircle size={18} />Admin</WaButton>
        <ul className="flex w-full justify-between text-sm font-bold md:w-auto md:gap-6">
          {links.map(([href, label]) => <li key={href}><a className="block py-2" href={href}>{label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
