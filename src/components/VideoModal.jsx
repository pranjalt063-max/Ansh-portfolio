import { useEffect } from "react";
import { X } from "lucide-react";
import { youtubeId } from "../data";

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={video.title}>
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-edge bg-panel" onClick={(e) => e.stopPropagation()}>
        <iframe
          className="aspect-video w-full bg-black"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId(video.url)}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <p className="font-display font-extrabold">{video.title}</p>
          <button onClick={onClose} className="rounded-full p-2 text-mute hover:bg-edge hover:text-paper" aria-label="Close video">
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
