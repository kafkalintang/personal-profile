"use client";

import React from "react";

// Definisi tipe Field agar sesuai dengan schema kita
export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "url" | "image" | "list" | "icon";
  placeholder?: string;
};

interface FieldInputProps {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
}

export function FieldInput({ field, value, onChange }: FieldInputProps) {
  // Render berdasarkan tipe field
  switch (field.type) {
    case "textarea":
      return (
        <textarea
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={4}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      );

    case "list":
      // Untuk array of strings, kita tampilkan sebagai textarea (1 baris = 1 item)
      return (
        <textarea
          value={Array.isArray(value) ? value.join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n").filter(Boolean))}
          rows={5}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          placeholder="Pisahkan dengan enter (baris baru)"
        />
      );

    case "icon":
      // Dropdown sederhana untuk memilih icon dari Lucide
      const icons = [
        "Code2",
        "Sparkles",
        "Lightbulb",
        "Rocket",
        "Laptop",
        "GraduationCap",
        "Coffee",
      ];
      return (
        <select
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          {icons.map((icon) => (
            <option key={icon} value={icon}>
              {icon}
            </option>
          ))}
        </select>
      );

    case "image":
      // Untuk sementara, kita pakai input teks URL/path gambar
      return (
        <input
          type="text"
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Contoh: /lintang.png"
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      );

    default:
      // Tipe 'text', 'url', atau default
      return (
        <input
          type={field.type === "url" ? "url" : "text"}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      );
  }
}