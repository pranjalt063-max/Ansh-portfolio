import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { profile } from "../data";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Form submit hone par user ka email app khulta hai (kisi backend ki zaroorat nahi).
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field = "w-full rounded-xl border border-edge bg-panel px-4 py-3 text-sm placeholder:text-mute focus:border-brand focus:outline-none";

  return (
    <section id="contact" className="section border-t border-edge bg-panel/40">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="h2">Let's edit something together</h2>
          <p className="mt-4 max-w-md text-mute">Project ki details bhejo, 24 ghante ke andar reply milega.</p>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-brand"><Mail size={18} className="text-brand" /> {profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-brand"><Phone size={18} className="text-brand" /> {profile.phone}</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="btn btn-ghost !py-2">{s.label}</a>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-edge bg-ink p-6 sm:p-8">
          <label className="block"><span className="mb-2 block text-sm text-mute">Your name</span>
            <input required className={field} value={f.name} onChange={set("name")} placeholder="Rahul Verma" /></label>
          <label className="block"><span className="mb-2 block text-sm text-mute">Email</span>
            <input required type="email" className={field} value={f.email} onChange={set("email")} placeholder="rahul@example.com" /></label>
          <label className="block"><span className="mb-2 block text-sm text-mute">About your project</span>
            <textarea required rows={5} className={field} value={f.message} onChange={set("message")} placeholder="Video type, length, deadline..." /></label>
          <button className="btn btn-primary w-full">Send message</button>
        </form>
      </div>
    </section>
  );
}
