import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";
import WaButton from "./WaButton";

const float = { animate: { y: [0, -10, 0] }, transition: { duration: 3, repeat: Infinity } };

export default function Hero({ onError }: { onError: (m: string) => void }) {
  return (
    <div id="home" className="bg-gradient-to-b from-petal via-lilac to-sky2">
      <section className="grid items-center gap-6 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">Robux Impianmu, Tinggal Klik!</h1>
          <p className="mt-3 text-lg">Top up Robux mudah, cepat, aman, dan harga bersahabat.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#paket" className="btn-main">Lihat Paket Robux</a>
            <WaButton className="btn bg-white" onError={onError}>Chat Admin</WaButton>
          </div>
        </div>
        <div className="relative mx-auto w-56 md:w-72" aria-hidden="true">
          <svg viewBox="0 0 200 220" className="w-full">
            <rect x="62" y="132" width="76" height="62" rx="14" fill="#8fd0ff" />
            <rect x="34" y="138" width="24" height="46" rx="11" fill="#ffd9c2" />
            <rect x="142" y="138" width="24" height="46" rx="11" fill="#ffd9c2" />
            <rect x="68" y="190" width="28" height="26" rx="8" fill="#3d2a5c" />
            <rect x="104" y="190" width="28" height="26" rx="8" fill="#3d2a5c" />
            <rect x="42" y="30" width="116" height="104" rx="30" fill="#ffd9c2" />
            <path d="M42 76V60q0-34 58-34t58 34v16q-30-4-44-24-22 24-72 24z" fill="#8b5fbf" />
            <circle cx="76" cy="92" r="9" fill="#3d2a5c" /><circle cx="124" cy="92" r="9" fill="#3d2a5c" />
            <circle cx="79" cy="89" r="3" fill="#fff" /><circle cx="127" cy="89" r="3" fill="#fff" />
            <circle cx="62" cy="110" r="8" fill="#ff9ec4" /><circle cx="138" cy="110" r="8" fill="#ff9ec4" />
            <path d="M88 108q12 14 24 0" stroke="#3d2a5c" strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
          <motion.span {...float} className="absolute -left-4 top-4 text-yellow-400"><Star size={34} fill="currentColor" /></motion.span>
          <motion.span {...float} className="absolute -right-2 top-16 text-candy"><Heart size={30} fill="currentColor" /></motion.span>
          <motion.span {...float} className="absolute -right-4 bottom-6 grid h-12 w-12 place-items-center rounded-full border-4 border-yellow-500 bg-yellow-300 font-display font-bold">R</motion.span>
        </div>
      </section>
    </div>
  );
}
