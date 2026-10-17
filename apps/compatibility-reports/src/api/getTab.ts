import { z } from 'zod';
import { createEndpoint } from 'zitejs/backend';
import { sheetsFetch, range } from '../lib/sheets';

export default createEndpoint({
  description: 'Reads the headers and rows of one spreadsheet tab',
  authenticated: true,
  inputSchema: z.object({ tab: z.string() }),
  outputSchema: z.object({
    headers: z.array(z.string()),
    rows: z.array(z.object({ rowNumber: z.number(), values: z.array(z.string()) })),
  }),
  execute: async ({ input }) => {
    const data = await sheetsFetch(`/values/${range(input.tab, 'A1:Z')}`);
    const values: string[][] = data.values ?? [];
    const headers = (values[0] ?? []).map((h) => String(h).trim());
    const rows = values
      .slice(1)
      .map((r, i) => ({ rowNumber: i + 2, values: headers.map((_, c) => String(r[c] ?? '').trim()) }))
      .filter((r) => r.values.some((v) => v));
    return { headers, rows };
  },
});
