import { useRef, useState } from "react";
import { ArrowDown, Play } from "lucide-react";
import { profile, stats, showreel, youtubeId } from "../data";

const FPS = 24, DURATION = 90;
const tc = (r) => {
  const t = Math.round(r * DURATION * FPS);
  return [Math.floor(t / FPS / 60), Math.floor(t / FPS) % 60, t % FPS].map((n) => String(n).padStart(2, "0")).join(":");
};

export default function Hero({ onPlay }) {
  const ref = useRef(null);
  const [x, setX] = useState(0.2);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    setX(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };

  return (
    <section id="top" ref={ref} onPointerMove={move} className="relative overflow-hidden border-b border-edge">
      <div className="container-x grid items-center gap-12 pb-32 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-panel px-3 py-1.5 text-xs text-mute">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> {profile.availability}
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.role} jo aapki kahani ko <span className="text-brand">tight, sharp</span> aur dekhne layak banata hai.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-mute">{profile.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">View my work <ArrowDown size={16} /></a>
            <a href="#contact" className="btn btn-ghost">Get a quote</a>
          </div>
        </div>

        <button onClick={() => onPlay(showreel)} className="group relative aspect-video overflow-hidden rounded-2xl border border-edge bg-panel text-left" aria-label="Play showreel">
          <img src={`https://img.youtube.com/vi/${youtubeId(showreel.url)}/maxresdefault.jpg`} onError={(e) => (e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId(showreel.url)}/hqdefault.jpg`)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute left-5 top-5 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-semibold">{showreel.title}</span>
          <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white transition group-hover:scale-110">
            <Play fill="currentColor" size={24} />
          </span>
        </button>
      </div>

      <div className="container-x relative z-10 -mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-panel px-6 py-5">
            <p className="font-display text-3xl font-extrabold">{s.value}</p>
            <p className="text-sm text-mute">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="h-16" />

      {/* timeline ruler — signature element */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 border-t border-edge sm:block"
        style={{ backgroundImage: "repeating-linear-gradient(90deg,#9a9fb0 0 1px,transparent 1px 80px),repeating-linear-gradient(90deg,#272a38 0 1px,transparent 1px 16px)", backgroundSize: "100% 16px,100% 8px", backgroundRepeat: "no-repeat" }}>
        <div className="absolute -top-[100vh] bottom-0 w-px bg-brand/70" style={{ left: `${x * 100}%` }}>
          <span className="absolute bottom-2 left-2 rounded bg-brand px-2 py-1 text-[11px] font-semibold tabular-nums text-white">{tc(x)}</span>
        </div>
      </div>
    </section>
  );
}
