import { process } from "../data";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <h2 className="h2">How we work together</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-brand pt-5">
              <span className="font-display text-sm font-extrabold text-brand">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
