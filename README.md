# Hansa

**[Click Here to Launch the Interactive Activity](https://financeprofessormckee.github.io/Hansa-Trading-League-Activity/)**

> **Status:** revised development version (November 2026), under review with David Friedman.
> Audited against WCAG 2.2 AA in December 2026 ([ACCESSIBILITY.md](ACCESSIBILITY.md)).
> It meets every Level A and AA criterion tested; screen readers were not tested.
> Review notes for this revision are in [REVIEW.md](REVIEW.md).

Build a trading league through comparative advantage, transport costs, and voluntary membership. Four cities make grain and cloth. Students invite cities into a league, set each city's production mix, and plan direct shipments. Newcomers join only if they beat their best no-trade outcome. Six turns are scored on cumulative gains over autarky. This revision adds a trading workspace: opportunity-cost city cards with share presets, a labor-use preview, a cargo manifest, council cards with expandable accounting, a side-by-side economy comparison, turn progress, ledger prompts, and CSV export.

## Educator Guide: Classroom Integration

This activity is a browser adaptation of Proposal 27 in David Friedman's
[Living Paper](http://daviddfriedman.com/Living_Paper/living_paper.htm) catalog of teaching programs
([original program descriptions](http://daviddfriedman.com/Living_Paper/Program_Descriptions/program_descriptions.htm)).

### The Economic Model

* **Production and trade:** labor split between grain and cloth; exporters pay transport labor.
* **Exchange ratios:** a reference table shows, for each route, how much cloth per grain can leave both cities better off after transport.
* **Voluntary membership:** every newcomer must beat autarky; members may take a loss and then leave.
* **Scenarios:** cheap transport, expensive transport, and equal opportunity costs, plus a worked example and five self-checks.
* **A rival league bids for Birch:** a fourth scenario about how a gain is divided. A rival guarantees Birch more each turn, and Birch stays only if your plan matches it. Meeting an offer moves the gain from Alder to Birch without changing the total. Alder and Birch can't meet the last two offers (122) by themselves, because Birch can get at most about 120 before Alder does better alone. Inviting Cedar makes those offers payable.

The full model, its adaptations from Friedman's description, and acceptance cases are in
[SPECIFICATION.md](SPECIFICATION.md). The recorded source brief is in [DESIGN.md](DESIGN.md).

### Running it locally

Open `index.html` in a browser. There's no build step, installation, or server, and
everything is local. Tests run with Node: `node tests/model-tests.cjs`,
`node tests/learning-tests.cjs`, and `node tests/rival-tests.cjs`.

### License and Citation

The source code for this web application is licensed under the [MIT License](LICENSE). You
are free to use, modify, and distribute the software, consistent with the Living Paper's
request that code based on Friedman's proposals remain open source.

The economic concepts are David Friedman's. The West Texas A&M University name, seal, and
branding assets are not covered by the license and do not imply institutional endorsement
of derivative works. If you use or adapt this activity, please cite this repository.

---
*Economic concepts: [David Friedman](http://daviddfriedman.com/Living_Paper/living_paper.htm). Development: [Eric McKee](https://github.com/financeprofessormckee),
Paul and Virginia Engler College of Business, West Texas A&M University.*

Historical Hansa work: Tom Courtney, with a later Java rewrite by Mikel Evins (credited on the Living Paper index; their code was not used here).
