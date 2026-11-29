"use client";
import { useEffect, useState } from "react";
import { aboutSchema, SectionConfig } from "@/lib/about-schema";
import { FieldInput } from "../components/FieldInput";

async function fetchSection(section: string) {
  const r = await fetch(`/api/content/${section}`);
  return r.json();
}

async function saveSection(cfg: SectionConfig, items: any[], data: any, id?: string) {
  if (cfg.multiple) {
    if (id) {
      await fetch(`/api/content/${cfg.section}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch(`/api/content/${cfg.section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }
  } else {
    // single: kalau sudah ada, update; kalau belum, create
    if (items[0]) {
      await fetch(`/api/content/${cfg.section}/${items[0].id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } else {
      await fetch(`/api/content/${cfg.section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    }
  }
}

export default function AboutDashboard() {
  const [state, setState] = useState<Record<string, any[]>>({});

  useEffect(() => {
    (async () => {
      const entries = await Promise.all(
        aboutSchema.map(async (cfg) => [cfg.section, await fetchSection(cfg.section)])
      );
      setState(Object.fromEntries(entries));
    })();
  }, []);

  const handleSave = async (cfg: SectionConfig, index: number | null, data: any) => {
    const items = state[cfg.section] ?? [];
    const id = index !== null ? items[index]?.id : undefined;
    await saveSection(cfg, items, data, id);
    // refresh
    const fresh = await fetchSection(cfg.section);
    setState((s) => ({ ...s, [cfg.section]: fresh }));
    alert("Tersimpan!");
  };

  return (
    <div className="space-y-10 p-6">
      <h1 className="text-2xl font-bold">Edit About Page</h1>
      {aboutSchema.map((cfg) => {
        const items = state[cfg.section] ?? [];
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
        return (
          <MultiSection
            key={cfg.section}
            cfg={cfg}
            items={items}
            onSave={(idx, d) => handleSave(cfg, idx, d)}
            onDelete={async (id) => {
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

function SingleSection({ cfg, initial, onSave }: any) {
  const [data, setData] = useState(initial);
  return (
    <section className="border rounded-2xl p-5 bg-white">
      <h2 className="font-semibold mb-4">{cfg.label}</h2>
      {cfg.fields.map((f: any) => (
        <div key={f.name} className="mb-3">
          <label className="block text-sm mb-1">{f.label}</label>
          <FieldInput
            field={f}
            value={data[f.name]}
            onChange={(v) => setData({ ...data, [f.name]: v })}
          />
        </div>
      ))}
      <button
        onClick={() => onSave(data)}
        className="mt-3 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm"
      >
        Simpan
      </button>
    </section>
  );
}

function MultiSection({ cfg, items, onSave, onDelete }: any) {
  const [drafts, setDrafts] = useState<Record<string, any>>({});
  return (
    <section className="border rounded-2xl p-5 bg-white">
      <h2 className="font-semibold mb-4">{cfg.label}</h2>
      {items.map((item: any, idx: number) => (
        <div key={item.id} className="border rounded-xl p-4 mb-3">
          {cfg.fields.map((f: any) => (
            <div key={f.name} className="mb-2">
              <label className="block text-sm mb-1">{f.label}</label>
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
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onSave(idx, drafts[item.id] ?? item.data)}
              className="bg-slate-900 text-white px-3 py-1.5 rounded text-sm"
            >
              Update
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="text-red-600 text-sm px-3 py-1.5"
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
      <AddNew cfg={cfg} onAdd={(d: any) => onSave(null, d)} />
    </section>
  );
}

function AddNew({ cfg, onAdd }: any) {
  const [data, setData] = useState(cfg.defaultData);
  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-sm text-slate-500">+ Tambah item baru</summary>
      <div className="mt-3">
        {cfg.fields.map((f: any) => (
          <div key={f.name} className="mb-2">
            <label className="block text-sm mb-1">{f.label}</label>
            <FieldInput
              field={f}
              value={data[f.name]}
              onChange={(v) => setData({ ...data, [f.name]: v })}
            />
          </div>
        ))}
        <button
          onClick={() => onAdd(data)}
          className="mt-2 bg-slate-900 text-white px-3 py-1.5 rounded text-sm"
        >
          Tambah
        </button>
      </div>
    </details>
  );
}