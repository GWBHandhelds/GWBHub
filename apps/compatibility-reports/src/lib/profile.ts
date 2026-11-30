import { zite } from 'zitejs/db';
import { sheetsFetch, range, HOME_TAB, fixDate } from './sheets';

type U = { id: string; email: string; firstName?: string | null; lastName?: string | null };

export async function getUsername(userId: string) {
  const p = await zite.profiles.findOne({ filters: { user: userId } });
  return p?.username?.trim() || '';
}

/** Names a user's reports may be recorded under in the "Uploaded By" column. */
export async function ownerNames(user: U) {
  const full = [user.firstName, user.lastName].filter(Boolean).join(' ');
  const username = await getUsername(user.id);
  return { username, display: username || full || user.email, all: [username, full, user.email].filter(Boolean).map((s) => s.toLowerCase()) };
}


export async function reportTabs() {
  const data = await sheetsFetch('?fields=sheets.properties(title,sheetId)');
  return (data.sheets ?? [])
    .map((s: any) => ({ title: s.properties.title as string, sheetId: s.properties.sheetId as number }))
    .filter((s: { title: string }) => s.title !== HOME_TAB);
}


export async function readTab(tab: string) {
  const res = await sheetsFetch(`/values/${range(tab, 'A1:AZ')}`);
  const values: string[][] = res.values ?? [];
  const headers = (values[0] ?? []).map((h) => String(h).trim());
  const dateCols = headers.map((h, i) => (/date/i.test(h) ? i : -1)).filter((i) => i >= 0);
  values.slice(1).forEach((r) => dateCols.forEach((c) => { if (r[c] != null) r[c] = fixDate(String(r[c])); }));
  return { headers, values };
}
