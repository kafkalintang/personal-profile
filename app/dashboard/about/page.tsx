"use client";

import { useEffect, useState } from "react";
import { aboutSchema, SectionConfig } from "@/lib/about-schema";
import { FieldInput } from "../components/FieldInput"; 

// --- FUNGSI API ---
async function fetchSection(section: string) {
  try {
    const res = await fetch(`/api/content/${section}`);
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("Gagal fetch section:", section, error);
    return [];
  }
}

async function saveSection(cfg: SectionConfig, items: any[], data: any, id?: string) {
  const url = id ? `/api/content/${cfg.section}/${id}` : `/api/content/${cfg.section}`;
  const method = id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Gagal menyimpan data");
  }
  return res.json();
}

// --- KOMPONEN UTAMA ---
export default function AboutDashboard() {
  const [state, setState] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);

  // Ambil data saat komponen dimuat
  useEffect(() => {
    (async () => {
      setLoading(true);
      const entries = await Promise.all(
        aboutSchema.map(async (cfg) => [cfg.section, await fetchSection(cfg.section)])
      );
      setState(Object.fromEntries(entries));
      setLoading(false);
    })();
  }, []);

  const handleSave = async (cfg: SectionConfig, index: number | null, data: any) => {
    try {
      const items = state[cfg.section] ?? [];
      const id = index !== null ? items[index]?.id : undefined;
      
      await saveSection(cfg, items, data, id);
      
      // Refresh data setelah simpan
      const fresh = await fetchSection(cfg.section);
      setState((s) => ({ ...s, [cfg.section]: fresh }));
      
      alert(`✅ ${cfg.label} berhasil disimpan!`);
    } catch (error) {
      alert(`❌ Gagal menyimpan ${cfg.label}`);
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-slate-500 animate-pulse">Memuat data dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 p-6 max-w-5xl mx-auto">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-bold text-slate-900">Edit About Page</h1>
        <p className="text-slate-500 mt-2">Kelola konten halaman "About Me" dari sini.</p>
      </div>

      {aboutSchema.map((cfg) => {
        const items = state[cfg.section] ?? [];

        // Render untuk Single Item (misal: Hero, Story)
        if (!cfg.multiple) {
          const data = items[0]?.data ?? cfg.defaultData;
          return (
            <SingleSection
              key={cfg.section}
              cfg={cfg}
              initial={data}
              onSave={(d) => handleSave(cfg, items[0] ? 0 : null, d)}
            />
          );
        }

        // Render untuk Multiple Items (misal: Journey, Interests)
        return (
          <MultiSection
            key={cfg.section}
            cfg={cfg}
            items={items}
            onSave={(idx, d) => handleSave(cfg, idx, d)}
            onDelete={async (id) => {
              if (!confirm("Yakin ingin menghapus item ini?")) return;
              await fetch(`/api/content/${cfg.section}/${id}`, { method: "DELETE" });
              setState((s) => ({
                ...s,
                [cfg.section]: s[cfg.section].filter((x) => x.id !== id),
              }));
            }}
          />
        );
      })}
    </div>
  );
}

// --- KOMPONEN BANTUAN ---

function SingleSection({ cfg, initial, onSave }: any) {
  const [data, setData] = useState(initial);

  return (
    <section className="border border-slate-200 rounded-2xl p-6 bg-white shadow-sm">
      <h2 className="text-xl font-semibold text-slate-800 mb-4 border-l-4 border-sky-500 pl-3">
        {cfg.label}
      </h2>
      <div className="space-y-4">
        {cfg.fields.map((f: any) => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              {f.label}
            </label>
            <FieldInput
              field={f}
              value={data[f.name]}
              onChange={(v) => setData({ ...data, [f.name]: v })}
            />
          </div>
        ))}
      </div>
      <button
        onClick={() => onSave(data)}
        className="mt-5 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition"
      >
        Simpan Perubahan
      </button>
    </section>
  );
}

function MultiSection({ cfg, items, onSave, onDelete }: any) {
  // State untuk menyimpan perubahan sementara per item (berdasarkan ID)
  const [drafts, setDrafts] = useState<Record<string, any>>({});

  return (
    <section className="border border-slate-200 rounded-2xl p-6 bg-white shadow-sm">
      <h2 className="text-xl font-semibold text-slate-800 mb-4 border-l-4 border-sky-500 pl-3">
        {cfg.label}
      </h2>
      
      <div className="space-y-4 mb-6">
        {items.length === 0 && (
          <p className="text-sm text-slate-400 italic">Belum ada data. Silakan tambah baru.</p>
        )}
        
        {items.map((item: any, idx: number) => (
          <div key={item.id} className="border border-slate-100 rounded-xl p-4 bg-slate-50 relative group">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cfg.fields.map((f: any) => (
                <div key={f.name} className={f.type === "textarea" ? "md:col-span-2" : ""}>
                  <label className="block text-xs font-medium text-slate-500 mb-1">
                    {f.label}
                  </label>
                  <FieldInput
                    field={f}
                    value={drafts[item.id]?.[f.name] ?? item.data[f.name]}
                    onChange={(v) =>
                      setDrafts((d) => ({
                        ...d,
                        [item.id]: { ...(d[item.id] ?? item.data), [f.name]: v },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
            
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => onSave(idx, drafts[item.id] ?? item.data)}
                className="bg-sky-600 text-white px-4 py-1.5 rounded-md text-xs font-medium hover:bg-sky-500 transition"
              >
                Update
              </button>
              <button
                onClick={() => onDelete(item.id)}
                className="text-red-600 text-xs font-medium px-3 py-1.5 hover:bg-red-50 rounded-md transition"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Form Tambah Baru */}
      <AddNew cfg={cfg} onAdd={(d: any) => onSave(null, d)} />
    </section>
  );
}

function AddNew({ cfg, onAdd }: any) {
  const [data, setData] = useState(cfg.defaultData);
  const [isOpen, setIsOpen] = useState(false);

  const handleAdd = () => {
    onAdd(data);
    setData(cfg.defaultData); // Reset form
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="text-sm font-medium text-sky-600 hover:text-sky-700 flex items-center gap-1"
      >
        + Tambah {cfg.label} Baru
      </button>
    );
  }

  return (
    <div className="mt-4 border border-sky-200 rounded-xl p-4 bg-sky-50/50">
      <h3 className="text-sm font-semibold text-slate-800 mb-3">Tambah Item Baru</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {cfg.fields.map((f: any) => (
          <div key={f.name} className={f.type === "textarea" ? "md:col-span-2" : ""}>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              {f.label}
            </label>
            <FieldInput
              field={f}
              value={data[f.name]}
              onChange={(v) => setData({ ...data, [f.name]: v })}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={handleAdd}
          className="bg-slate-900 text-white px-4 py-1.5 rounded-md text-xs font-medium hover:bg-slate-700"
        >
          Tambah
        </button>
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-500 text-xs px-3 py-1.5 hover:bg-slate-200 rounded-md"
        >
          Batal
        </button>
      </div>
    </div>
  );
}