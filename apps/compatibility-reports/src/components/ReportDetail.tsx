import { ExternalLink } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@project/components/ui/sheet';
import { Badge } from '@project/components/ui/badge';
import { isFieldVisible } from '../lib/labels';

type Row = { rowNumber: number; values: string[] };

export default function ReportDetail({ headers, row, onClose }: { headers: string[]; row: Row | null; onClose: () => void }) {
  const titleIdx = Math.max(0, headers.findIndex((h) => h.toLowerCase() === 'game name'));
  const statusIdx = headers.findIndex((h) => h.toLowerCase() === 'status');
  return (
    <Sheet open={!!row} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {row && (
          <>
            <SheetHeader className="space-y-2 border-b pb-4 text-left">
              <SheetTitle className="text-2xl">{row.values[titleIdx] || 'Report'}</SheetTitle>
              <SheetDescription className="flex items-center gap-2">
                {statusIdx >= 0 && row.values[statusIdx] && (
                  <Badge className="rounded-full border-transparent bg-primary/15 text-primary shadow-none">{row.values[statusIdx]}</Badge>
                )}
                <span className="font-mono text-xs">Row {row.rowNumber}</span>
              </SheetDescription>
            </SheetHeader>
            <dl className="divide-y">
              {headers.map((h, i) => i !== titleIdx && h && isFieldVisible(h, (k) => row.values[headers.indexOf(k)]) && (
                <div key={h + i} className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{h}</dt>
                  <dd className="mt-1 whitespace-pre-wrap break-words text-sm">
                    {!row.values[i] ? <span className="text-muted-foreground">—</span>
                      : /^https?:\/\//.test(row.values[i]) ? (
                        <a href={row.values[i]} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 break-all text-primary hover:underline">
                          {row.values[i]} <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ) : row.values[i]}
                  </dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
