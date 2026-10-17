import { useState } from 'react';
import { toast } from 'sonner';
import { Plus, Loader2 } from 'lucide-react';
import { addReport } from 'zitejs/api';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Textarea } from '@project/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@project/components/ui/dialog';

const AUTO = ['date added', 'uploaded by'];

export default function AddReportDialog({ tab, headers, onAdded }: { tab: string; headers: string[]; onAdded: () => void }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const fields = headers.filter((h) => h && !AUTO.includes(h.toLowerCase()));
  const first = fields[0];
  const valid = !!values[first]?.trim();

  const submit = async () => {
    setSaving(true);
    try {
      await addReport({ tab, values });
      toast.success('Report added');
      setValues({});
      setOpen(false);
      onAdded();
    } catch (e: any) {
      toast.error(e.message ?? 'Could not add report');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button><Plus className="mr-1 h-4 w-4" />Add report</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader><DialogTitle>New report · {tab}</DialogTitle></DialogHeader>
        <div className="grid gap-4 py-2">
          {fields.map((h) => (
            <div key={h} className="grid gap-1.5">
              <Label>{h}{h === first && <span className="text-primary"> *</span>}</Label>
              {/info|notes/i.test(h) ? (
                <Textarea value={values[h] ?? ''} onChange={(e) => setValues({ ...values, [h]: e.target.value })} />
              ) : (
                <Input value={values[h] ?? ''} onChange={(e) => setValues({ ...values, [h]: e.target.value })} />
              )}
            </div>
          ))}
          {first && !valid && <p className="text-xs text-muted-foreground">{first} is required.</p>}
          <p className="text-xs text-muted-foreground">Date added and your name are filled in automatically.</p>
        </div>
        <DialogFooter>
          <Button onClick={submit} disabled={!valid || saving}>
            {saving && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
