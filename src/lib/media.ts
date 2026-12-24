import data from '../data/media.json';

export type Media = (typeof data)[number] & { caption?: string; changes?: string };
const required = ['type', 'id', 'file', 'title', 'creator', 'sourceUrl', 'licence', 'accessed', 'alt'] as const;

// The build stops if a media item lacks a field (PLAN.md section 5).
for (const m of data as Media[])
  for (const key of required) if (!m[key]) throw new Error(`media.json: ${m.id ?? m.file} is missing ${key}`);

export const media = data as Media[];
export const item = (id: string) => {
  const found = media.find((m) => m.id === id);
  if (!found) throw new Error(`media.json has no item ${id}`);
  return found;
};
