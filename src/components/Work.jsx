import { useState } from "react";
import { Play } from "lucide-react";
import { projects, youtubeId } from "../data";

export default function Work({ onPlay }) {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="h2">Selected work</h2>
            <p className="mt-3 max-w-lg text-mute">Kisi bhi video pe click karo aur yahin play ho jayega.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${c === cat ? "border-paper bg-paper text-ink" : "border-edge text-mute hover:text-paper"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <button key={p.title + i} onClick={() => onPlay(p)} className="group overflow-hidden rounded-2xl border border-edge bg-panel text-left transition hover:border-brand">
              <div className="relative aspect-video overflow-hidden bg-black">
                <img src={`https://img.youtube.com/vi/${youtubeId(p.url)}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-80" />
                <span className="absolute inset-0 m-auto grid h-14 w-14 place-items-center rounded-full bg-white/90 text-ink opacity-90 transition group-hover:bg-brand group-hover:text-white">
                  <Play fill="currentColor" size={20} />
                </span>
                <span className="absolute left-3 top-3 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-semibold">{p.category}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-extrabold">{p.title}</h3>
                <p className="mt-1 text-sm text-mute">{p.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
