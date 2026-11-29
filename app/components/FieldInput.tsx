"use client";
import { Field } from "@/lib/about-schema";

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  switch (field.type) {
    case "textarea":
      return (
        <textarea
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={4}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      );
    case "list":
      return (
        <textarea
          value={Array.isArray(value) ? value.join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n").filter(Boolean))}
          rows={5}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      );
    case "icon":
      return (
        <select
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        >
          {["Code2", "Sparkles", "Lightbulb", "Rocket", "Laptop", "GraduationCap", "Coffee"].map(
            (i) => <option key={i} value={i}>{i}</option>
          )}
        </select>
      );
    default:
      return (
        <input
          type={field.type === "url" ? "url" : "text"}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      );
  }
}