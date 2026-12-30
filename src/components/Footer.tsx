import { store } from "../data/config";
import WaButton from "./WaButton";

export default function Footer({ onError }: { onError: (m: string) => void }) {
  const socials = [["Instagram", store.instagram], ["TikTok", store.tiktok]].filter(([, url]) => url);
  return (
    <footer className="bg-plum px-4 pb-28 pt-10 text-center text-white">
      <p className="font-display text-2xl font-bold">{store.name}</p>
      <p className="mx-auto mt-2 max-w-md">{store.description}</p>
      <nav className="my-4 flex flex-wrap justify-center gap-4 font-bold">
        <a href="#home">Home</a><a href="#paket">Daftar Robux</a><a href="#cara">Cara Order</a><a href="#faq">FAQ</a>
        <WaButton className="underline" onError={onError}>WhatsApp Admin</WaButton>
        {socials.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>)}
      </nav>
      <p className="text-sm">© {new Date().getFullYear()} {store.name}. Tidak berafiliasi dengan Roblox Corporation.</p>
    </footer>
  );
}
