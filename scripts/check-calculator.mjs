// Three hand-checked sample calculations for src-personal/toolOrBuild.ts.
// Run: node scripts/check-calculator.mjs   (Node 23.6+ strips the TypeScript types itself)
// The expected values were worked out by hand; see the comments.
import { calculate, invalid } from '../src-personal/toolOrBuild.ts';

const cases = [
  {
    name: 'A: build pays off in month 17',
    // labour 5·6·50·52/12 = 6,500 · tool 6,500·0.7 + 5·40 = 4,750 · build 6,500·0.4 + 300 = 2,900
    // gain 1,850 a month · 30,000 / 1,850 = 16.2 → month 17
    input: { people: 5, hoursPerWeek: 6, hourlyCost: 50, toolSaving: 30, licence: 40, buildSaving: 60, buildCost: 30000, running: 300 },
    monthly: { today: 6500, tool: 4750, build: 2900 },
    at12: { today: 78000, tool: 57000, build: 64800 },
    at36: { today: 234000, tool: 171000, build: 134400 },
    breakEven: 17,
  },
  {
    name: 'B: build never catches up',
    // labour 2·3·40·52/12 = 1,040 · tool 520 + 2·20 = 560 · build 520 + 100 = 620 · gain −60
    input: { people: 2, hoursPerWeek: 3, hourlyCost: 40, toolSaving: 50, licence: 20, buildSaving: 50, buildCost: 15000, running: 100 },
    monthly: { today: 1040, tool: 560, build: 620 },
    at12: { today: 12480, tool: 6720, build: 22440 },
    at36: { today: 37440, tool: 20160, build: 37320 },
    breakEven: null,
  },
  {
    name: 'C: larger team, build pays off in month 8',
    // labour 12·10·65·52/12 = 33,800 · tool 33,800·0.8 + 12·60 = 27,760 · build 33,800·0.55 + 800 = 19,390
    // gain 8,370 a month · 60,000 / 8,370 = 7.2 → month 8
    input: { people: 12, hoursPerWeek: 10, hourlyCost: 65, toolSaving: 20, licence: 60, buildSaving: 45, buildCost: 60000, running: 800 },
    monthly: { today: 33800, tool: 27760, build: 19390 },
    at12: { today: 405600, tool: 333120, build: 292680 },
    at36: { today: 1216800, tool: 999360, build: 758040 },
    breakEven: 8,
  },
];

let failed = 0;
const near = (a, b) => Math.abs(a - b) < 0.005;
const same = (got, want) => Object.keys(want).every((k) => near(got[k], want[k]));
for (const c of cases) {
  const r = calculate(c.input);
  const ok = same(r.monthly, c.monthly) && same(r.at[12], c.at12) && same(r.at[36], c.at36) && r.breakEven === c.breakEven;
  if (!ok) { failed++; console.error(`FAIL ${c.name}`, JSON.stringify(r)); } else console.log(`ok   ${c.name}`);
}

const edge = [
  ['no build cost, same saving: month 1', calculate({ ...cases[1].input, buildCost: 0, running: 40 }).breakEven === 1],
  ['missing field is reported', invalid({ ...cases[0].input, licence: undefined }).join() === 'licence'],
  ['saving over 100 % is rejected', invalid({ ...cases[0].input, toolSaving: 120 }).join() === 'toolSaving'],
  ['negative value is rejected', invalid({ ...cases[0].input, running: -1 }).join() === 'running'],
  ['complete input passes', invalid(cases[2].input).length === 0],
];
for (const [name, ok] of edge) { if (!ok) { failed++; console.error(`FAIL ${name}`); } else console.log(`ok   ${name}`); }

if (failed) { console.error(`${failed} failed`); process.exit(1); }
