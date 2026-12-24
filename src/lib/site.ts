/** Every internal link goes through this so it works under the repository name. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

export const menu = [
  { path: '', label: 'Home' },
  { path: 'about/', label: 'About the Destination' },
  { path: 'things-to-do/', label: 'Things to Do' },
  { path: 'local-cuisine/', label: 'Local Cuisine' },
  { path: 'visitor-information/', label: 'Visitor Information' },
];

export const CREDIT = 'Original graphic, made with AI-assisted code (Claude Code)';

/** Anchor id from a name, for contacts and places. */
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
