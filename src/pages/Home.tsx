import { useCallback, useState } from "react";
import { MessageCircle } from "lucide-react";
import Catalog from "../components/Catalog";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Info from "../components/Info";
import Navbar from "../components/Navbar";
import OrderModal from "../components/OrderModal";
import Payments from "../components/Payments";
import WaButton from "../components/WaButton";
import type { RobuxPackage } from "../data/config";
import { useToast } from "../hooks/useToast";

export default function Home() {
  const [selected, setSelected] = useState<RobuxPackage | null>(null);
  const { message, show } = useToast();
  const close = useCallback(() => setSelected(null), []);
  return (
    <>
      <Navbar onError={show} />
      <main><Hero onError={show} /><Catalog onBuy={setSelected} /><Info /><Payments toast={show} /></main>
      <Footer onError={show} />
      <WaButton className="btn fixed bottom-4 right-4 z-10 h-14 w-14 bg-green-700 px-0 text-white shadow-xl" label="Chat admin di WhatsApp" onError={show}>
        <MessageCircle />
      </WaButton>
      {selected && <OrderModal initial={selected} onClose={close} toast={show} />}
      <div role="status" className="pointer-events-none fixed inset-x-4 top-28 z-40 flex justify-center">
        {message && <p className="rounded-2xl bg-plum px-4 py-3 font-bold text-white shadow-xl">{message}</p>}
      </div>
    </>
  );
}
