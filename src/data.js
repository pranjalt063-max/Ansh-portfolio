// ✏️ SIRF YEH FILE EDIT KARO — baaki code ko chhedne ki zaroorat nahi.

export const profile = {
  name: "Ansh Tiwari",
  role: "Video Editor",
  headline: "Main footage ko aisi story banata hoon jo log poori dekhte hain.",
  sub: "YouTube videos, reels, ads aur short films — cutting, color grading, motion graphics aur sound design ek hi jagah.",
  availability: "Available for new roles in Delhi ncr",
  location: "Delhi, India",
  email: "you@example.com",
  phone: "+91 8766384775",
  about: [
    "Main 3+ saal se creators aur brands ke liye video edit kar raha hoon. Mera kaam sirf cuts lagana nahi, balki pacing, music aur visuals se ek clear story banana hai.",
    "Har project ke saath main brief samajhta hoon, time pe deliver karta hoon aur revisions me flexible rehta hoon.",
  ],
  tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Photoshop", "Audition", "CapCut"],
  socials: [
    { label: "YouTube", url: "https://youtube.com/@yourchannel" },
    { label: "Instagram", url: "https://instagram.com/yourhandle" },
    { label: "LinkedIn", url: "https://linkedin.com/in/yourprofile" },
  ],
};

export const stats = [
  { value: "120+", label: "Videos delivered" },
  { value: "25+", label: "Happy clients" },
  { value: "3 yrs", label: "Experience" },
  { value: "48 hrs", label: "Avg. turnaround" },
];

// Hero me jo video play hoga (showreel). Apni showreel ka YouTube link yahan daalo.
export const showreel = { title: "Showreel 2026", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" };

// category kuch bhi likho — filter buttons apne-aap ban jaate hain.
// url: normal link, youtu.be ya Shorts — sab chalega.
export const projects = [
  { title: "Travel Vlog — Ladakh", category: "YouTube", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", note: "Story cuts, music sync, color grade" },
  { title: "Brand Ad — 30 sec", category: "Ads", url: "https://youtu.be/jNQXAC9IVRw", note: "Motion graphics + sound design" },
  { title: "Reel Pack Vol. 1", category: "Reels", url: "https://www.youtube.com/shorts/9bZkp7q19f0", note: "Fast-paced vertical edits" },
  { title: "Short Film — Chai", category: "Films", url: "https://www.youtube.com/watch?v=kJQP7kiw5Fk", note: "Narrative edit + cinematic grade" },
  { title: "Podcast Highlights", category: "YouTube", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", note: "Multi-cam cut, captions" },
  { title: "Product Launch Promo", category: "Ads", url: "https://youtu.be/jNQXAC9IVRw", note: "Kinetic type, VFX cleanup" },
];

export const services = [
  { icon: "Film", title: "YouTube editing", text: "Retention-focused cuts, b-roll, captions and thumbnails-ready exports." },
  { icon: "Smartphone", title: "Reels & Shorts", text: "Vertical edits with hooks, trending audio sync and bold subtitles." },
  { icon: "Megaphone", title: "Ads & promos", text: "Crisp 15–60 sec spots with motion graphics for brands and launches." },
  { icon: "Palette", title: "Color grading", text: "Consistent, cinematic looks that match your brand or story mood." },
  { icon: "Sparkles", title: "Motion graphics", text: "Titles, lower thirds, transitions and simple VFX in After Effects." },
  { icon: "Headphones", title: "Sound design", text: "Clean dialogue, music mixing and effects that make cuts land." },
];

export const process = [
  { title: "Brief", text: "Aap footage aur references bhejte ho, hum goal aur style tay karte hain." },
  { title: "First cut", text: "Rough edit 24–48 ghante me, taaki story aur pacing pehle hi dikh jaye." },
  { title: "Revisions", text: "Feedback ke hisaab se polish — 2 rounds of revisions included." },
  { title: "Delivery", text: "Final export aapke platform ke format me, project files ke saath." },
];

export const testimonials = [
  { name: "Rohan Mehta", role: "YouTuber, 250K subs", quote: "Edits itni fast aur clean aati hain ki meri watch time clearly badh gayi. Hamesha deadline se pehle deliver." },
  { name: "Priya Sharma", role: "Marketing Lead, Brandly", quote: "Brief ek baar me samajh liya. Ad ka final output exactly waisa tha jaisa hum imagine kar rahe the." },
  { name: "Aarav Kapoor", role: "Filmmaker", quote: "Color grading aur sound ne meri short film ko next level pe pahuncha diya. Highly recommended." },
];

export function youtubeId(url) {
  const m = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
