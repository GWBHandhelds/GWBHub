// Display names for sheet tabs (the Google Sheet tab names stay unchanged).
const LABELS: Record<string, string> = {
  'Awesome Table Data': 'PC Games On Android',
};

export const tabLabel = (tab: string) => LABELS[tab] ?? tab;

// Tabs hidden from the app entirely.
export const HIDDEN_TABS = ['PC Games On Android'];
