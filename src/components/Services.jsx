import { Film, Smartphone, Megaphone, Palette, Sparkles, Headphones } from "lucide-react";
import { services } from "../data";

const icons = { Film, Smartphone, Megaphone, Palette, Sparkles, Headphones };

export default function Services() {
  return (
    <section id="services" className="section border-y border-edge bg-panel/40">
      <div className="container-x">
        <h2 className="h2">What I do</h2>
        <p className="mt-3 max-w-lg text-mute">Ek editor, poora post-production workflow.</p>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = icons[s.icon] || Film;
            return (
              <div key={s.title} className="bg-ink p-7">
                <Icon className="text-brand" size={26} />
                <h3 className="mt-5 font-display text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
