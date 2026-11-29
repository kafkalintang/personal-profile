// lib/about-schema.ts

export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "url" | "image" | "list" | "icon";
  placeholder?: string;
};

export type SectionConfig = {
  section: string;
  label: string;
  multiple: boolean;
  fields: Field[];
  defaultData: Record<string, unknown>;
};

export const aboutSchema: SectionConfig[] = [
  {
    section: "about-hero",
    label: "Hero / Intro",
    multiple: false,
    fields: [
      { name: "name", label: "Nama", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "intro", label: "Intro", type: "textarea" },
      { name: "photo", label: "Foto", type: "image" },
    ],
    defaultData: { name: "", title: "", intro: "", photo: "" },
  },
  {
    section: "about-story",
    label: "My Story",
    multiple: false,
    fields: [
      { name: "heading", label: "Judul", type: "text" },
      { name: "paragraphs", label: "Paragraf (1 per baris)", type: "list" },
    ],
    defaultData: { heading: "", paragraphs: [] },
  },
  {
    section: "about-journey",
    label: "Journey Timeline",
    multiple: true,
    fields: [
      { name: "year", label: "Tahun", type: "text" },
      { name: "title", label: "Judul", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "icon", label: "Icon (nama lucide)", type: "icon" },
    ],
    defaultData: { year: "", title: "", subtitle: "", description: "", icon: "Code2" },
  },
  {
    section: "about-interests",
    label: "Interests",
    multiple: true,
    fields: [
      { name: "title", label: "Judul", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
      { name: "icon", label: "Icon", type: "icon" },
    ],
    defaultData: { title: "", description: "", icon: "Sparkles" },
  },
  {
    section: "about-values",
    label: "Principles / Values",
    multiple: true,
    fields: [
      { name: "number", label: "Nomor (01, 02, ...)", type: "text" },
      { name: "title", label: "Judul", type: "text" },
      { name: "description", label: "Deskripsi", type: "textarea" },
    ],
    defaultData: { number: "01", title: "", description: "" },
  },
  {
    section: "about-note",
    label: "Personal Note",
    multiple: false,
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "paragraph", label: "Paragraf", type: "textarea" },
    ],
    defaultData: { heading: "", paragraph: "" },
  },
];