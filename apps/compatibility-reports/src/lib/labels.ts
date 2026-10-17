// Display names for sheet tabs (the Google Sheet tab names stay unchanged).
const LABELS: Record<string, string> = {
  'Awesome Table Data': 'PC Game On Android',
};

export const tabLabel = (tab: string) => LABELS[tab] ?? tab;
