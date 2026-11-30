import { integrations } from 'zitejs/integrations';

export const SPREADSHEET_ID = '1uEA7WrOCQ7usDQNjf9rhvCx87IWeD6KE9kKVHQ9KGHw';
export const HOME_TAB = 'Home';

export async function sheetsFetch(path: string, init?: RequestInit) {
  const { accessToken } = await integrations.get('googlesheets');
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`Google Sheets error ${res.status}: ${await res.text()}`);
  return res.json();
}

export const range = (tab: string, r: string) => encodeURIComponent(`'${tab.replace(/'/g, "''")}'!${r}`);

/** Turns a Google Sheets date serial (e.g. "46327") shown in a number-formatted column into M/D/YYYY. */
export function fixDate(v: string) {
  const s = String(v ?? '').trim();
  if (!/^\d{5}(\.\d+)?$/.test(s)) return s;
  const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(s)) * 86400000);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}/${d.getUTCFullYear()}`;
}
