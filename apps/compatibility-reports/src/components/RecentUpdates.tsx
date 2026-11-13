import { Sparkles } from 'lucide-react';
import { Badge } from '@project/components/ui/badge';

// Add new updates at the TOP — only the 5 newest are shown, so the oldest drops off automatically.
const UPDATES: { date: string; category: string; text: string }[] = [
  { date: 'Nov 2026', category: 'Tabs', text: 'New tab added: 3DS On Android — browse and submit 3DS compatibility reports.' },
  { date: 'Nov 2026', category: 'Settings', text: 'You can now edit your own reports from My reports in Settings.' },
  { date: 'Oct 2026', category: 'Tabs', text: 'New tabs added: PC Games On Android and Ports On Android — browse and submit reports for each.' },
  { date: 'Oct 2026', category: 'Access', text: 'Browse every tab without signing in — sign in only to add or manage reports.' },
  { date: 'Oct 2026', category: 'Reports', text: 'New field sets for DroidDeck, GameHub, GameHub Lite and WinNative reports.' },
];

const MAX = 5;

export default function RecentUpdates() {
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-semibold"><Sparkles className="h-5 w-5 text-primary" />Recent Updates</h2>
      <ul className="divide-y overflow-hidden rounded-xl border bg-card">
        {UPDATES.slice(0, MAX).map((u, i) => (
          <li key={i} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-3">
            <div className="flex items-center gap-2">
              <Badge className="w-20 justify-center rounded-full border-transparent bg-primary/15 text-primary shadow-none">{u.category}</Badge>
              <span className="w-16 font-mono text-xs text-muted-foreground">{u.date}</span>
            </div>
            <p className="text-sm">{u.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
