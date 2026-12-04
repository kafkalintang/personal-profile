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

const stats = [
  { icon: BookMarked, label: "Stories", value: "4" },
  { icon: Clock, label: "In Progress", value: "1" },
  { icon: Star, label: "Genres", value: "5+" },
];

function BookCover({
  cover,
  title,
  className = "",
}: {
  cover: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={`group/cover relative aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-lg ring-1 ring-slate-200/70 ${className}`}
    >
      <Image
        src={cover}
        alt={`Cover novel ${title}`}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover transition-transform duration-700 ease-out group-hover/cover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/cover:opacity-100" />
    </div>
  );
}

function ReadButton({ pdf }: { pdf: string }) {
  return (
    <a
      href={pdf}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-md shadow-slate-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20"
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

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Draft: "bg-amber-50 text-amber-700 ring-amber-200",
    Concept: "bg-sky-50 text-sky-700 ring-sky-200",
    "In Progress": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  };
  const cls = styles[status] ?? "bg-slate-100 text-slate-600 ring-slate-200";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}

export default function NovelPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 antialiased selection:bg-slate-900 selection:text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-b from-white via-white to-slate-50/60">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-purple-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
            <Library size={16} />
            <span>Personal Literary Corner</span>
          </div>

          <div className="grid items-end gap-10 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
                Stories & Imagination
              </p>

              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                Stories I write,
                <br />
                <span className="bg-gradient-to-r from-slate-400 to-slate-600 bg-clip-text text-transparent">
                  worlds I imagine.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                A small collection of stories, fictional worlds, unfinished
                thoughts, and characters that once lived inside my imagination
                and eventually found their way onto paper.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#featured"
                  className="group inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-md shadow-slate-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg"
                >
                  Explore Stories
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-5 py-3 text-sm font-medium text-slate-700 backdrop-blur transition-all duration-300 hover:border-slate-300 hover:bg-white"
                >
                  The Collection
                </a>
              </div>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-gray-200 bg-white/80 p-4 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Icon size={18} className="mb-2 text-slate-400" />
                    <p className="text-2xl font-semibold tracking-tight">
                      {s.value}
                    </p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED NOVEL */}
      <section
        id="featured"
        className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-24"
      >
        <div className="mb-10 flex items-center gap-3">
          <Sparkles size={18} className="text-slate-500" />
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
            Featured Story
          </p>
          <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent" />
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
          {/* COVER */}
          <div className="group relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-sky-100 via-transparent to-purple-100 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90" />
            <BookCover cover={featured.cover} title={featured.title} />
          </div>

          {/* CONTENT */}
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <StatusBadge status={featured.status} />
              <span className="text-sm text-slate-400">{featured.genre}</span>
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {featured.title}
            </h2>

            <p className="mt-3 text-lg italic text-slate-500">
              {featured.subtitle}
            </p>

            <div className="my-7 h-px w-16 bg-gradient-to-r from-slate-400 to-slate-200" />

            <p className="text-base leading-8 text-slate-600">
              {featured.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <ReadButton pdf={featured.pdf} />
              <span className="text-xs leading-6 text-slate-400">
                Opens the novel in PDF format.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER NOVELS */}
      <section
        id="collection"
        className="border-t border-gray-100 bg-gray-50/70"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
                The Collection
              </p>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Other stories
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Stories that are still growing, waiting to be finished, or
                simply written because some ideas deserve their own world.
              </p>
            </div>
            <div className="text-sm text-slate-400">
              {novels.length} stories in collection
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {novels.map((novel) => (
              <article
                key={novel.id}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <BookCover
                  cover={novel.cover}
                  title={novel.title}
                  className="rounded-xl"
                />

                <div className="mt-6 flex flex-1 flex-col">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <StatusBadge status={novel.status} />
                    <span className="text-xs text-slate-400">
                      {novel.genre}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-slate-700">
                    {novel.title}
                  </h3>

                  <p className="mt-2 text-sm italic leading-6 text-slate-500">
                    {novel.subtitle}
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {novel.description}
                  </p>

                  <div className="mt-6">
                    <ReadButton pdf={novel.pdf} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WRITING PHILOSOPHY */}
      <section className="relative overflow-hidden border-t border-gray-100 bg-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(148,163,184,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-slate-50">
              <Feather size={24} className="text-slate-500" />
            </div>

            <Quote size={20} className="mx-auto mb-4 text-slate-300" />

            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Some stories are meant to be written.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Not every thought can be expressed out loud. Some find their way
              into fictional characters, unexpected plot twists, conversations,
              and stories that may never be perfect, but are worth telling
              anyway.
            </p>

            <p className="mt-4 text-sm italic text-slate-400">
              Written with imagination, one story at a time.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row md:px-12 md:text-left">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Literary Corner. All rights reserved.
          </p>

          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-slate-900"
          >
            Back to Personal Website
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}