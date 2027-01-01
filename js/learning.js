/* Learning tools for Hansa. The economic rules remain in HansaModel. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./model.js'));
  else root.HansaLearning = factory(root.HansaModel);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';
  function compare(state, draft) {
    // Only the scenario changes. Membership, turn, production shares and shipments
    // are held fixed; model.preview does not mutate either input or award points.
    // The rival economy has the same costs as the inexpensive one, so it would add nothing.
    return Object.keys(M.scenarios).filter(function (id) { return !M.scenarios[id].rival; }).map(function (id) {
      var counterfactual = Object.assign({}, state, { scenario: id });
      return { scenario: id, result: M.preview(counterfactual, draft) };
    });
  }
  function tradeRange(scenario, first, second) {
    // Cloth-per-grain ratios at which direct trade can help both cities. The grain
    // exporter needs more cloth than the labor in one delivered grain could make at
    // home; the cloth exporter must pay less than one home-grown grain costs it.
    var t = M.route(scenario, first, second).cost;
    var a = M.scenarios[scenario].costs[M.ids.indexOf(first)], b = M.scenarios[scenario].costs[M.ids.indexOf(second)];
    var firstSendsGrain = a[0] / a[1] <= b[0] / b[1], g = firstSendsGrain ? a : b, c = firstSendsGrain ? b : a;
    var min = (g[0] + t) / g[1], max = c[0] / (c[1] + t);
    return { grainExporter: firstSendsGrain ? first : second, clothExporter: firstSendsGrain ? second : first,
      min: min, max: max, open: max - min > M.EPS, equalCosts: Math.abs(a[0] / a[1] - b[0] / b[1]) <= M.EPS };
  }
  function csv(state) {
    var headers = ['scenario', 'turn', 'city', 'grain_share_percent', 'transport_labor', 'grain_labor', 'cloth_labor',
      'grain_produced', 'cloth_produced', 'grain_imported', 'cloth_imported', 'grain_exported', 'cloth_exported',
      'grain_consumed', 'cloth_consumed', 'utility', 'autarky_utility', 'gain', 'cumulative_city_gain',
      'member_before', 'joined', 'left', 'member_after', 'turn_gain', 'cumulative_score'];
    var rival = !!M.scenarios[state.scenario].rival;
    if (rival) headers.push('rival_offer');
    var lines = [headers], cumulative = [0, 0, 0, 0];
    state.history.forEach(function (turn) {
      turn.rows.forEach(function (r, i) {
        cumulative[i] += r.gain;
        // Quantities are blank for a city with the rival, which promises it only a utility.
        var line = [state.scenario, turn.turn, M.name(r.id), r.active ? turn.plan.shares[i] : r.withRival ? null : 50, r.transport,
          r.labor[0], r.labor[1], r.production[0], r.production[1], r.imports[0], r.imports[1], r.exports[0], r.exports[1],
          r.consumption[0], r.consumption[1], r.utility, r.baseline, r.gain, cumulative[i],
          turn.membersBefore.includes(r.id), turn.admitted.includes(r.id), turn.departed.includes(r.id),
          turn.membersAfter.includes(r.id), turn.score, turn.total];
        if (rival) line.push(r.offer);
        lines.push(line);
      });
    });
    return lines.map(function (row) { return row.map(function (value) {
      return '"' + String(value === null ? '' : value).replace(/"/g, '""') + '"';
    }).join(','); }).join('\r\n') + '\r\n';
  }
  return { tradeRange: tradeRange, compare: compare, csv: csv };
});
