import { useEffect, useMemo, useState } from 'react';
import { getTab, GetTabOutputType } from 'zitejs/api';
import { Input } from '@project/components/ui/input';
import { Skeleton } from '@project/components/ui/skeleton';
import { Search } from 'lucide-react';
import ReportTable from './ReportTable';
import { tabLabel } from '../lib/labels';
import AddReportDialog from './AddReportDialog';

export default function TabPage({ tab, readOnly }: { tab: string; readOnly: boolean }) {
  const [data, setData] = useState<GetTabOutputType | null>(null);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');

  const load = () => getTab({ tab }).then(setData).catch((e) => setError(e.message ?? 'Failed to load'));
  useEffect(() => { load(); }, [tab]);

  const rows = useMemo(() => {
    if (!data) return [];
    const s = q.toLowerCase();
    return s ? data.rows.filter((r) => r.values.some((v) => v.toLowerCase().includes(s))) : data.rows;
  }, [data, q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{tabLabel(tab)}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {readOnly ? 'Recently added games across all sheets.' : 'Community compatibility reports.'}
            {data && <span className="ml-2 font-mono text-primary">{data.rows.length} entries</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="pl-9" />
          </div>
          {!readOnly && data && <AddReportDialog tab={tab} headers={data.headers} onAdded={load} />}
        </div>
      </div>
      {error ? (
        <p className="text-destructive">{error}</p>
      ) : !data ? (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="h-11 border-b bg-muted/40" />
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-6 border-b px-4 py-3.5 last:border-0">
              {[30, 20, 15, 12, 10].map((w, j) => <Skeleton key={j} className="h-4 bg-muted" style={{ width: `${w}%` }} />)}
            </div>
          ))}
        </div>
      ) : (
        <ReportTable headers={data.headers} rows={rows} />
      )}
    </div>
  );
}
