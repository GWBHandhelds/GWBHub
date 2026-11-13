import { useState } from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';
import { Badge } from '@project/components/ui/badge';
import { cn } from '@project/components/lib/utils';

// Edit this list to announce new changes — newest first.
const UPDATES: { date: string; category: string; text: string }[] = [
  { date: 'Nov 2026', category: 'Tabs', text: 'New tab added: 3DS On Android — browse and submit 3DS compatibility reports.' },
  { date: 'Nov 2026', category: 'Settings', text: 'You can now edit your own reports from My reports in Settings.' },
  { date: 'Oct 2026', category: 'Tabs', text: 'New tabs added: PC Games On Android and Ports On Android — browse and submit reports for each.' },
  { date: 'Oct 2026', category: 'Access', text: 'Browse every tab without signing in — sign in only to add or manage reports.' },
  { date: 'Oct 2026', category: 'Reports', text: 'New field sets for DroidDeck, GameHub, GameHub Lite and WinNative reports.' },
  { date: 'Oct 2026', category: 'UI', text: 'Pick a cover image for each game you report, shown on cards and details.' },
  { date: 'Oct 2026', category: 'Profile', text: 'Customize your username and profile picture, or delete your account.' },
  { date: 'Oct 2026', category: 'Home', text: 'Home now shows entries as cards plus a Weekly Spotlight of top contributors.' },
  { date: 'Oct 2026', category: 'Tabs', text: 'Tabs wrap on mobile instead of scrolling sideways, with new tab icons.' },
];

export default function RecentUpdates() {
  const [all, setAll] = useState(false);
  const shown = all ? UPDATES : UPDATES.slice(0, 3);
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold"><Sparkles className="h-5 w-5 text-primary" />Recent Updates</h2>
      <ul className="divide-y overflow-hidden rounded-xl border bg-card">
        {shown.map((u, i) => (
          <li key={i} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-3">
            <div className="flex items-center gap-2">
              <Badge className="w-20 justify-center rounded-full border-transparent bg-primary/15 text-primary shadow-none">{u.category}</Badge>
              <span className="w-16 font-mono text-xs text-muted-foreground">{u.date}</span>
            </div>
            <p className="text-sm">{u.text}</p>
          </li>
        ))}
      </ul>
      {UPDATES.length > 3 && (
        <button onClick={() => setAll(!all)} className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
          {all ? 'Show less' : `Show all ${UPDATES.length} updates`}
          <ChevronDown className={cn('h-4 w-4 transition-transform', all && 'rotate-180')} />
        </button>
      )}
    </section>
  );
}
