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
