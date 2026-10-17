import { createElement } from 'react';
import { Monitor, PcCase, Smartphone, Home, type LucideIcon } from 'lucide-react';

// Display names for sheet tabs (the Google Sheet tab names stay unchanged).
const LABELS: Record<string, string> = {
  'Awesome Table Data': 'PC Games On Android',
};

export const tabLabel = (tab: string) => LABELS[tab] ?? tab;

const ICONS: Record<string, LucideIcon[]> = {
  'Awesome Table Data': [Monitor, PcCase],
  'Ports On Android': [Smartphone],
  Home: [Home],
};

export function TabIcons({ tab, className }: { tab: string; className?: string }) {
  const icons = ICONS[tab];
  if (!icons) return null;
  return createElement('span', { className: 'inline-flex items-center gap-0.5' },
    ...icons.map((I, i) => createElement(I, { key: i, className })));
}

// Tabs hidden from the app entirely.
export const HIDDEN_TABS = ['PC Games On Android'];
