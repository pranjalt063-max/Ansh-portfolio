import { MapPin } from "lucide-react";
import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="h2">About me</h2>
          <p className="mt-4 flex items-center gap-2 text-mute"><MapPin size={16} /> {profile.location}</p>
        </div>
        <div>
          {profile.about.map((p, i) => (
            <p key={i} className="mb-5 max-w-prose text-lg leading-relaxed text-paper/90">{p}</p>
          ))}
          <p className="mb-3 mt-8 text-sm font-semibold text-mute">Tools I use</p>
          <ul className="flex flex-wrap gap-2">
            {profile.tools.map((t) => (
              <li key={t} className="rounded-lg border border-edge bg-panel px-3 py-1.5 text-sm">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
