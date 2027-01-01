'use strict';
// The rival-league economy. Expected utilities are computed here from the published
// labor and route costs, not with the model's own helpers.
const assert = require('node:assert/strict');
const M = require('../js/model.js'), L = require('../js/learning.js');
let checks = 0;
function eq(a, b, why) { checks++; assert.deepEqual(a, b, why); }
function ok(value, why) { checks++; assert.ok(value, why); }
function near(a, b, why, tolerance = 1e-9) { ok(Math.abs(a - b) <= tolerance, `${why}: ${a} vs ${b}`); }
const ship = (from, to, good, amount) => ({ from, to, good, amount });
const u = (grain, cloth) => 2 * Math.sqrt(grain * cloth);
const AUTARKY = { alder: 100 / Math.sqrt(2), birch: 100 / Math.sqrt(2), cedar: 100 / Math.sqrt(8) };
const OFFERS = [null, 90, 100, 110, 122, 122];

// Alder makes only grain and Birch only cloth; Alder sends `grain` for `cloth`.
// Each pays 0.1 labor per unit sent and needs 1 labor per unit of its own good.
function pair(grain, cloth) {
  const d = M.draft(); d.shares = [100, 0, 50, 50];
  d.shipments = [ship('alder', 'birch', 'grain', grain), ship('birch', 'alder', 'cloth', cloth)];
  return { draft: d, alder: u(100 - 1.1 * grain, cloth), birch: u(grain, 100 - 1.1 * cloth) };
}
// Cedar also sends Birch grain (2 labor each) for cloth, over the other water route.
function trio(grain, cloth, cedarGrain, cedarCloth) {
  const d = M.draft(); d.shares = [100, 0, 100, 50];
  d.shipments = [ship('alder', 'birch', 'grain', grain), ship('birch', 'alder', 'cloth', cloth),
    ship('cedar', 'birch', 'grain', cedarGrain), ship('birch', 'cedar', 'cloth', cedarCloth)];
  return { draft: d, alder: u(100 - 1.1 * grain, cloth), birch: u(grain + cedarGrain, 100 - 1.1 * (cloth + cedarCloth)),
    cedar: u((100 - 0.1 * cedarGrain) / 2 - cedarGrain, cedarCloth) };
}
function at(turn, members) {
  // A session that has reached this turn with these members. Earlier turns are idle.
  const s = M.initial('rival'); s.turn = turn; s.members = members; s.history = Array(turn).fill({}); return s;
}
const birch = p => p.rows[1];

// The economy itself: only the offers differ from inexpensive transport.
eq(M.scenarios.rival.costs, M.scenarios.inexpensive.costs, 'Same production costs as inexpensive transport');
eq(M.scenarios.rival.factor, M.scenarios.inexpensive.factor, 'Same transport costs as inexpensive transport');
for (const scenario of Object.keys(M.scenarios)) for (const id of M.ids) for (let turn = 0; turn <= 6; turn++) {
  eq(M.offer(scenario, id, turn), scenario === 'rival' && id === 'birch' && turn < 6 ? OFFERS[turn] : null, `Offer to ${id} in ${scenario}, turn ${turn + 1}`);
}
for (const bad of [['missing', 'birch'], ['rival', 'missing'], ['constructor', 'birch']]) { checks++; assert.throws(() => M.offer(bad[0], bad[1], 0), RangeError); }

// Every turn: the offer decides Birch's answer, and only Birch's.
OFFERS.forEach((offer, turn) => {
  const need = offer === null ? AUTARKY.birch : offer;
  for (const [grain, cloth] of [[50, 50], [45, 46], [48, 43], [53, 38], [57, 34], [30, 60]]) {
    const plan = pair(grain, cloth), label = `turn ${turn + 1}, ${grain} grain for ${cloth} cloth`;
    const asMember = M.preview(at(turn, ['alder', 'birch']), plan.draft);
    near(asMember.rows[0].utility, plan.alder, 'Alder utility, ' + label); near(birch(asMember).utility, plan.birch, 'Birch utility, ' + label);
    eq(birch(asMember).offer, offer, 'Offer recorded, ' + label);
    eq(asMember.departed.includes('birch'), plan.birch < need, 'Birch stays only if it gets the offer, ' + label);
    eq(asMember.departed.includes('alder'), plan.alder < AUTARKY.alder, 'Alder still compares with autarky, ' + label);
    near(asMember.score, plan.alder + plan.birch - AUTARKY.alder - AUTARKY.birch, 'Score still counts gains over autarky, ' + label);
    const asCandidate = M.preview(at(turn, ['alder']), Object.assign({}, plan.draft, { candidates: ['birch'] }));
    eq(asCandidate.canExecute, plan.birch > need, 'Birch joins only if it beats the offer, ' + label);
    eq(asCandidate.rejected, plan.birch > need ? [] : ['birch'], 'Refusal named, ' + label);
  }
});

// Exactly meeting the offer keeps a member but does not win a newcomer. With 50 cloth
// returned, Birch keeps 45, so 100 utility takes 2500 / 45 grain.
const exact = pair(2500 / 45, 50); near(exact.birch, 100, 'Exact offer fixture');
eq(M.preview(at(2, ['alder', 'birch']), exact.draft).departed.includes('birch'), false, 'A tie keeps a member');
eq(M.preview(at(2, ['alder']), Object.assign({}, exact.draft, { candidates: ['birch'] })).rejected, ['birch'], 'A tie does not win a newcomer');

// Meeting a higher offer moves the gain and leaves the total almost unchanged.
const splits = [pair(45, 46), pair(48, 43), pair(53, 38), pair(57, 34)], totals = splits.map(p => p.alder + p.birch);
ok(Math.max(...totals) - Math.min(...totals) < 0.0001, 'The total is the same however the gain is divided');
for (let i = 1; i < splits.length; i++) ok(splits[i].birch > splits[i - 1].birch && splits[i].alder < splits[i - 1].alder, 'What Birch gains, Alder gives up');

// Alder alone cannot pay the last two offers. With Alder kept at autarky, the most it can
// give Birch is 2(100 - sqrt(1375)) / sqrt(1.1). Search all labor splits to confirm it.
const ceiling = 2 * (100 - Math.sqrt(1375)) / Math.sqrt(1.1);
ok(ceiling > 110 && ceiling < 122, 'The pair can meet the fourth offer but not the fifth');
let best = 0;
for (let sa = 0; sa <= 100; sa += 5) for (let sb = 0; sb <= 100; sb += 5) for (let g = 0; g <= 90; g++) for (let c = 0; c <= 90; c++) {
  const a = 100 - 0.1 * g, b = 100 - 0.1 * c;
  const ag = a * sa / 100 - g, ac = a * (100 - sa) / 200, bg = b * sb / 200, bc = b * (100 - sb) / 100 - c;
  if (ag < 0 || bc < 0 || u(ag, ac + c) < AUTARKY.alder) continue;
  best = Math.max(best, u(bg + g, bc));
}
ok(best <= ceiling && best > ceiling - 1, `No division of labor beats the limit: ${best} vs ${ceiling}`);

// Cedar makes the same offer payable with every city better off than it would be alone.
const three = trio(50, 30, 25, 15), full = M.preview(at(4, ['alder', 'birch']), Object.assign({}, three.draft, { candidates: ['cedar'] }));
for (const [i, id] of ['alder', 'birch', 'cedar'].entries()) near(full.rows[i].utility, three[id], 'Three-city utility for ' + id);
ok(full.canExecute && full.departed.length === 0 && full.admitted.includes('cedar'), 'Cedar joins and nobody leaves');
ok(three.birch > 122 && three.alder > AUTARKY.alder && three.cedar > AUTARKY.cedar, 'All three do better together');
ok(full.score > totals[0] - AUTARKY.alder - AUTARKY.birch + 8, 'The third city adds to the total');

// A whole session that answers every offer.
let s = M.initial('rival'), d = Object.assign({}, pair(50, 50).draft, { candidates: ['birch'] }), expected = 0;
const plans = [pair(50, 50), pair(50, 50), pair(48, 43), pair(53, 38), three, three];
plans.forEach((plan, turn) => {
  const before = JSON.stringify(s), next = M.execute(s, Object.assign({}, plan.draft, { candidates: turn === 0 ? ['birch'] : turn === 4 ? ['cedar'] : [] }));
  ok(next.ok, `Turn ${turn + 1} executes`); eq(JSON.stringify(s), before, 'Execution leaves the earlier state alone');
  eq(next.result.departed, [], `Nobody leaves on turn ${turn + 1}`); s = next.state;
  expected += plan.alder + plan.birch - AUTARKY.alder - AUTARKY.birch + (plan.cedar ? plan.cedar - AUTARKY.cedar : 0);
});
eq(s.members, ['alder', 'birch', 'cedar'], 'The league ends with three cities'); near(s.score, expected, 'Session score', 1e-8);

// Repeating the even split instead: Birch leaves after turn 3 with a real gain that still scores.
s = M.initial('rival'); d = Object.assign({}, pair(50, 50).draft, { candidates: ['birch'] });
let last;
for (let i = 0; i < 3; i++) { last = M.execute(s, d); s = last.state; d = last.draft; }
eq(last.result.departed, ['birch'], 'The third offer beats the even split'); eq(s.members, ['alder'], 'Birch has left');
ok(birch(last.result).gain > 24, 'Birch was gaining from trade when it left'); near(s.score, 6 * (u(45, 50) - AUTARKY.alder), 'Its gains still count', 1e-8);
eq(d, M.draft(), 'A departure resets the plan');

// With the rival, Birch has a utility but no quantities, and adds nothing to the score.
const away = M.preview(s, M.draft()), gone = birch(away);
ok(away.canExecute && gone.withRival && gone.status === 'Outside: with the rival league', 'Birch is with the rival');
near(gone.utility, 110, 'Its utility is the guarantee'); near(away.score, 0, 'It adds nothing to your score', 0);
eq([gone.transport, gone.labor, gone.production, gone.consumption, gone.imports, gone.exports], [null, [null, null], [null, null], [null, null], [null, null], [null, null]], 'No invented quantities');
ok(!birch(M.preview(at(0, ['alder']), M.draft())).withRival, 'Before the first offer Birch is simply outside');
for (const id of ['inexpensive', 'expensive', 'equal']) ok(M.preview(M.initial(id), M.draft()).rows.every(r => r.offer === null && r.reserve === r.baseline && !r.withRival), 'No rival in ' + id);

// The comparison holds costs up against each other, so it leaves this economy out.
eq(L.compare(s, M.draft()).map(c => c.scenario), ['inexpensive', 'expensive', 'equal'], 'Three cost comparisons');
// CSV: one extra column, and blanks rather than invented quantities.
s = M.execute(s, M.draft()).state;
const rows = L.csv(s).trim().split('\r\n').map(line => line.slice(1, -1).split('","')), col = name => rows[0].indexOf(name);
eq(rows[0].length, 26, 'The offer is exported'); ok(rows.every(r => r.length === 26), 'Every row has the same columns');
eq(rows.slice(1).filter(r => r[col('city')] === 'Birch').map(r => r[col('rival_offer')]), ['', '90', '100', '110'], 'Offers by turn');
const birchAway = rows[14]; eq(birchAway[col('city')], 'Birch', 'Row checked is Birch, turn 4');
for (const name of ['grain_share_percent', 'transport_labor', 'grain_produced', 'cloth_consumed']) eq(birchAway[col(name)], '', name + ' is blank while Birch is with the rival');
eq(birchAway[col('gain')], '0', 'No gain while away');
console.log(`Hansa rival league: ${checks.toLocaleString('en-US')} checks, 0 failures.`);
