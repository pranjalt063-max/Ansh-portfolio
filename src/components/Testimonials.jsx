import { Quote } from "lucide-react";
import { testimonials } from "../data";

export default function Testimonials() {
  return (
    <section className="section border-y border-edge bg-panel/40">
      <div className="container-x">
        <h2 className="h2">Kind words</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-edge bg-ink p-7">
              <Quote className="text-brand" size={24} />
              <blockquote className="mt-4 flex-1 leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/20 font-display font-extrabold text-brand">{t.name[0]}</span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-mute">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
