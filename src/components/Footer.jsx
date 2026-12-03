import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-edge py-8">
      <div className="container-x flex flex-wrap items-center justify-between gap-3 text-sm text-mute">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href="#top" className="hover:text-paper">Back to top</a>
      </div>
    </footer>
  );
}
