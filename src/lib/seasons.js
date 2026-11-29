// Loads every season folder under src/data/seasons/<year>/.
// Adding a season = adding a folder with the same five JSON files. No page code changes.
const files = import.meta.glob('../data/seasons/*/*.json', { eager: true, import: 'default' });

const byYear = {};
for (const [path, data] of Object.entries(files)) {
  const m = path.match(/seasons\/(\d{4})\/(\w+)\.json$/);
  if (!m) continue;
  const [, year, name] = m;
  (byYear[year] ??= { year: Number(year) })[name] = data;
}

export const seasons = Object.values(byYear).sort((a, b) => b.year - a.year);
export const getSeason = (year) => byYear[String(year)];

export function scoreText(g) {
  if (g.forfeit) return `${g.result} (forfeit)`;
  // Our score first: wins read larger–smaller, losses smaller–larger.
  return `${g.result} ${g.us}–${g.them}`;
}

export function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

export const opponentText = (g) => `${g.home ? 'vs' : '@'} ${g.opponent}`;
