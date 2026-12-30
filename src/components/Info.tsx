import { Gamepad2, MessageCircle, ShieldCheck, ShoppingBag } from "lucide-react";
import { faqs, steps, testimonials } from "../data/content";

const icons = [ShoppingBag, Gamepad2, MessageCircle, ShieldCheck];

export default function Info() {
  return (
    <>
      <section id="cara">
        <h2>Cara Order</h2>
        <ol className="grid gap-3 md:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s} className="flex items-center gap-3 rounded-3xl bg-lilac p-4 font-bold md:flex-col md:text-center">
                <Icon className="shrink-0 text-candy" aria-hidden="true" /><span>{i + 1}. {s}</span>
              </li>
            );
          })}
        </ol>
      </section>
      <section id="faq">
        <h2>FAQ</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="mb-2 rounded-2xl border-2 border-lilac p-4">
            <summary className="cursor-pointer font-extrabold">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </section>
      <section>
        <h2>Contoh testimoni</h2>
        <p className="mb-4 text-sm">Ini teks contoh, bukan ulasan pelanggan asli.</p>
        <div className="grid gap-3 md:grid-cols-3">
          {testimonials.map((t) => <blockquote key={t} className="rounded-3xl bg-sky2 p-5">{t}</blockquote>)}
        </div>
      </section>
    </>
  );
}
