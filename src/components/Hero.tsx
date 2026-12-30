import WaButton from "./WaButton";

export default function Hero({ onError }: { onError: (m: string) => void }) {
  return (
    <div id="home" className="overflow-hidden bg-gradient-to-br from-candy to-plum text-white">
      <section className="grid items-center gap-4 pb-8 pt-8 md:grid-cols-2">
        <img src="/chibi.webp" alt="Karakter chibi bertopi putih" className="mx-auto w-64 drop-shadow-2xl md:order-2 md:w-96" />
        <div className="text-center md:text-left">
          <h1 className="-rotate-2 font-display text-5xl leading-tight md:text-7xl" style={{ textShadow: "4px 5px 0 #0d1430" }}>Robux Impianmu, Tinggal Klik!</h1>
          <p className="mt-4 inline-block rounded-full border-2 border-white bg-plum px-4 py-2 font-bold">Top up Robux mudah, cepat, aman, dan harga bersahabat.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#paket" className="btn-main">Lihat Paket Robux</a>
            <WaButton className="btn bg-white text-plum" onError={onError}>Chat Admin</WaButton>
          </div>
        </div>
      </section>
    </div>
  );
}
