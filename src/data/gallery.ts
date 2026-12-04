// Static gallery photos (public/galeria). Browser-safe for prerendering.
export type GalleryCategory = "manicura" | "pedicura" | "pestanas-cejas";

export const GALLERY_FILTERS: { id: GalleryCategory | "todas"; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "manicura", label: "Manicura" },
  { id: "pedicura", label: "Pedicura" },
  { id: "pestanas-cejas", label: "Pestañas y Cejas" },
];

const group = (slug: string, label: string, count: number, category: GalleryCategory) =>
  Array.from({ length: count }, (_, i) => ({ src: `/galeria/${slug}-${i + 1}.jpg`, alt: `${label} ${i + 1}`, category }));

export const GALLERY = [
  ...group("manicura", "Manicura", 23, "manicura"),
  ...group("pedicura", "Pedicura", 2, "pedicura"),
  ...group("lifting-coreano", "Pestañas y lifting coreano", 4, "pestanas-cejas"),
  ...group("laminado-cejas", "Cejas y laminado", 3, "pestanas-cejas"),
];
