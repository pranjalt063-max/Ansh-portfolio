import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data";

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Process", "#process"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-edge/70 bg-ink/80 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-lg font-extrabold">{profile.name}</a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="text-sm text-mute transition hover:text-paper">{l}</a>
          ))}
          <a href="#contact" className="btn btn-primary !py-2">Hire me</a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-x flex flex-col gap-1 pb-5 md:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-mute hover:bg-panel hover:text-paper">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
