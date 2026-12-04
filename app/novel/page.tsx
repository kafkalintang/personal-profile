import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Feather,
  Library,
  Sparkles,
  Clock,
  BookMarked,
  Star,
  Quote,
  MoveRight,
} from "lucide-react";

const novels = [
  {
    id: "seandainya",
    title: "Seandainya Aku Boleh Lelah",
    subtitle: "tentang lelah yang tidak selalu bisa dijelaskan",
    genre: "Drama · Fiction",
    status: "Draft",
    cover: "/ko.jpg",
    pdf: "/novels/seandainya.pdf",
    description:
      "Sebuah cerita tentang seseorang yang mencoba bertahan di tengah hal-hal yang tidak selalu berjalan sesuai harapan.",
  },
  {
    id: "mungkin-ini",
    title: "Mungkin Ini Tentang Kamu",
    subtitle: "beberapa perasaan memang tidak pernah selesai",
    genre: "Romance · Fiction",
    status: "Concept",
    cover: "/mungkin.jpg",
    pdf: "/novels/mungkin-ini.pdf",
    description:
      "Tentang perasaan, pertemuan, dan seseorang yang mungkin selalu menjadi bagian dari cerita.",
  },
  {
    id: "ternyata",
    title: "Aku Yang Terlambat Sadar",
    subtitle: "tentang sesuatu yang terasa nyata, tetapi tidak pernah menjadi milik",
    genre: "Romance · Drama",
    status: "Concept",
    cover: "/gambar3.jpg",
    pdf: "/novels/ternyata.pdf",
    description:
      "Sebuah kisah mengenai harapan, kehilangan, dan kenyataan bahwa tidak semua hal yang terasa dekat benar-benar bisa dimiliki.",
  },
];

const featured = {
  title: "Chori Chori Chupke Chupke",
  subtitle: "tiga hati, satu cerita yang rumit",
  genre: "Romantic Comedy · Campus Life",
  status: "In Progress",
  cover: "/ALN.jpg",
  pdf: "/novels/chori-chori.pdf",
  description:
    "Di antara tugas kuliah, dunia teknologi, persahabatan, dan perasaan yang tidak pernah sederhana, ada tiga orang yang perlahan terjebak dalam cerita mereka sendiri. Sebuah cerita tentang cinta, salah paham, kecemburuan, dan hal-hal kecil yang justru membuat semuanya semakin rumit.",
};

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Draft: "bg-amber-100 text-amber-800",
    Concept: "bg-sky-100 text-sky-800",
    "In Progress": "bg-emerald-100 text-emerald-800",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}

function ReadButton({
  pdf,
  variant = "dark",
}: {
  pdf: string;
  variant?: "dark" | "light";
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5";
  const styles =
    variant === "dark"
      ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:shadow-xl"
      : "bg-white text-slate-900 ring-1 ring-slate-200 hover:ring-slate-300 hover:shadow-lg";

  return (
    <a
      href={pdf}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles}`}
    >
      <BookOpen size={16} />
      Read Novel
      <ArrowUpRight
        size={15}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default function NovelPage() {
  return (
    <main className="min-h-screen bg-[#fafaf9] text-slate-900 antialiased selection:bg-slate-900 selection:text-white">

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-[#fafaf9]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Library size={16} />
            </div>
            <span className="text-sm font-bold tracking-tight">Literary Corner</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-500 md:flex">
            <a href="#featured" className="transition hover:text-slate-900">Featured</a>
            <a href="#collection" className="transition hover:text-slate-900">Collection</a>
            <a href="#philosophy" className="transition hover:text-slate-900">About</a>
          </nav>
          <Link
            href="/"
            className="text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            ← Back
          </Link>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-[#fafaf9]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:px-12 md:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-slate-500 shadow-sm ring-1 ring-slate-200/70">
              <Sparkles size={13} className="text-amber-500" />
              Personal Literary Corner
            </div>

            <h1 className="text-[2.75rem] font-black leading-[0.95] tracking-tight md:text-7xl">
              Stories I write,
              <br />
              <span className="text-slate-300">worlds I imagine.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
              A small collection of stories, fictional worlds, unfinished
              thoughts, and characters that once lived inside my imagination —
              and eventually found their way onto paper.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#featured"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Explore Stories
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <div className="flex items-center gap-3 pl-2">
                <div className="flex -space-x-2">
                  {novels.slice(0, 3).map((n) => (
                    <div key={n.id} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white">
                      <Image src={n.cover} alt={n.title} fill sizes="32px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-tight text-slate-500">
                  <span className="font-semibold text-slate-900">4 stories</span>
                  <br />
                  in the collection
                </p>
              </div>
            </div>
          </div>

          {/* Big stacked cover cluster */}
          <div className="relative mx-auto h-[340px] w-full max-w-md md:h-[460px]">
            {novels.map((n, i) => {
              const offsets = [
                "left-[2%] top-6 w-[52%] -rotate-6 z-10",
                "left-[24%] top-0 w-[52%] rotate-2 z-20",
                "right-[0%] top-10 w-[52%] rotate-8 z-30",
              ];
              return (
                <div
                  key={n.id}
                  className={`absolute aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/5 transition-all duration-500 hover:z-40 hover:scale-105 hover:rotate-0 ${offsets[i]}`}
                >
                  <Image
                    src={n.cover}
                    alt={`Cover ${n.title}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 240px"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section id="featured" className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          {/* Cover with editorial number */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -left-5 -top-5 z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-xl font-black text-white shadow-xl">
              01
            </div>
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-200">
              <div className="relative aspect-[3/4]">
                <Image
                  src={featured.cover}
                  alt={`Cover ${featured.title}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
                <p className="text-xs font-medium uppercase tracking-widest text-white/70">
                  Featured Story
                </p>
                <p className="mt-1 text-lg font-bold text-white">
                  {featured.title}
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <StatusBadge status={featured.status} />
              <span className="text-sm font-medium text-slate-400">
                {featured.genre}
              </span>
            </div>

            <h2 className="text-4xl font-black leading-[1.05] tracking-tight md:text-5xl">
              {featured.title}
            </h2>

            <p className="mt-4 text-xl italic text-slate-400">
              {featured.subtitle}
            </p>

            <div className="my-8 h-px w-20 bg-gradient-to-r from-slate-900 to-transparent" />

            <p className="text-base leading-8 text-slate-600">
              {featured.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <ReadButton pdf={featured.pdf} />
              <span className="text-xs leading-5 text-slate-400">
                Opens the novel
                <br />
                in PDF format.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COLLECTION ================= */}
      <section id="collection" className="border-y border-slate-200/60 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
                <BookMarked size={14} /> The Collection
              </p>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                Other stories
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600">
                Stories that are still growing, waiting to be finished, or
                simply written because some ideas deserve their own world.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm font-medium text-slate-500 ring-1 ring-slate-200">
              <Clock size={14} />
              {novels.length} in progress & drafts
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {novels.map((novel, idx) => (
              <article
                key={novel.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-[#fafaf9] ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10 hover:ring-slate-300"
              >
                {/* Cover with index overlay */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={novel.cover}
                    alt={`Cover ${novel.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-sm font-black text-slate-900 backdrop-blur">
                    {String(idx + 2).padStart(2, "0")}
                  </div>
                  <div className="absolute bottom-4 left-5">
                    <StatusBadge status={novel.status} />
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <span className="mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    {novel.genre}
                  </span>

                  <h3 className="text-2xl font-bold leading-tight tracking-tight">
                    {novel.title}
                  </h3>

                  <p className="mt-2 text-sm italic leading-6 text-slate-500">
                    {novel.subtitle}
                  </p>

                  <p className="mt-5 flex-1 text-sm leading-7 text-slate-600">
                    {novel.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5">
                    <ReadButton pdf={novel.pdf} variant="light" />
                    <span className="text-xs font-medium text-slate-400">
                      PDF
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PHILOSOPHY (dark editorial) ================= */}
      <section id="philosophy" className="relative overflow-hidden bg-slate-900 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.15),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.12),transparent_55%)]" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:px-12 md:py-32">
          <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            <Feather size={22} className="text-white" />
          </div>

          <Quote size={28} className="mx-auto mb-6 text-white/20" />

          <h2 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">
            Some stories are
            <br />
            meant to be written.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            Not every thought can be expressed out loud. Some find their way
            into fictional characters, unexpected plot twists, conversations,
            and stories that may never be perfect, but are worth telling
            anyway.
          </p>

          <p className="mt-8 text-sm italic text-slate-500">
            — Written with imagination, one story at a time.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <BookMarked size={15} /> 4 stories
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span className="flex items-center gap-2">
              <Star size={15} /> 5+ genres
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span className="flex items-center gap-2">
              <Clock size={15} /> Always writing
            </span>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-center md:flex-row md:px-12 md:text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <Library size={14} />
            </div>
            <span className="text-sm font-semibold">Literary Corner</span>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Literary Corner. All rights reserved.
          </p>

          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            Back to Personal Website
            <MoveRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}