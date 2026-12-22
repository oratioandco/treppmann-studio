// Tool or custom build, for one process: the arithmetic behind /rechner/ and /en/calculator/.
// Every figure comes from the visitor's own input. Nothing here has a default value, and
// nothing is stored or sent: the page runs this in the browser only.
// Checked by scripts/check-calculator.mjs (node, no dependencies).

export interface Inputs {
  people: number;        // people who do the process
  hoursPerWeek: number;  // hours each of them spends on it per week
  hourlyCost: number;    // cost of one working hour, in €
  toolSaving: number;    // share of that time a standard tool saves, 0–100 %
  licence: number;       // tool licence per user and month, in €
  buildSaving: number;   // share of that time a custom build saves, 0–100 %
  buildCost: number;     // one-off cost of the custom build, in €
  running: number;       // monthly running cost of the custom build, in €
}

export interface Result {
  monthly: { today: number; tool: number; build: number };
  // Cumulative cost after 12 and 36 months, build cost included.
  at: Record<12 | 36, { today: number; tool: number; build: number }>;
  // First month in which the custom build has cost no more in total than the tool.
  // null: the build never catches up, because it saves no more per month than the tool.
  breakEven: number | null;
}

export const WEEKS_PER_MONTH = 52 / 12;

export function calculate(i: Inputs): Result {
  const labour = i.people * i.hoursPerWeek * i.hourlyCost * WEEKS_PER_MONTH;
  const monthly = {
    today: labour,
    tool: labour * (1 - i.toolSaving / 100) + i.people * i.licence,
    build: labour * (1 - i.buildSaving / 100) + i.running,
  };
  const after = (months: number) => ({
    today: monthly.today * months,
    tool: monthly.tool * months,
    build: i.buildCost + monthly.build * months,
  });
  const gain = monthly.tool - monthly.build;
  let breakEven: number | null = null;
  if (i.buildCost <= 0 && gain >= 0) breakEven = 1;
  else if (gain > 0) breakEven = Math.max(1, Math.ceil(i.buildCost / gain - 1e-9));
  return { monthly, at: { 12: after(12), 36: after(36) }, breakEven };
}

// Returns the names of fields that are missing or out of range.
export function invalid(i: Partial<Record<keyof Inputs, number>>): (keyof Inputs)[] {
  const keys: (keyof Inputs)[] = ['people', 'hoursPerWeek', 'hourlyCost', 'toolSaving', 'licence', 'buildSaving', 'buildCost', 'running'];
  return keys.filter((k) => {
    const v = i[k];
    if (v === undefined || !Number.isFinite(v) || v < 0) return true;
    if ((k === 'toolSaving' || k === 'buildSaving') && v > 100) return true;
    if (k === 'hoursPerWeek' && v > 168) return true;
    return false;
  });
}
