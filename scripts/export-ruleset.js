// Writes docs/RULESET.md from the production rules (app/rules.js), the regression tests (tests/rules.test.js)
// and the Marine Order 505 Schedule 3 and 4 text saved in docs/sources. Run: node scripts/export-ruleset.js
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const R = require(path.join(root, 'app', 'rules.js'));
const MO = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'sources', 'mo505-schedules-3-4.json'), 'utf8'));
const log = console.log; console.log = () => {}; const results = require(path.join(root, 'tests', 'rules.test.js')); console.log = log;
const code = fs.readFileSync(path.join(root, 'app', 'rules.js'), 'utf8');
const dn = c => { const d = R.dutyOf(c); return d ? `${c} (${d.name})` : c; };
const yn = v => v == null ? 'not available' : v;
let md = `# Askel ruleset export\n\n`;
md += `| | |\n|---|---|\n| Ruleset version | ${R.RULESET.version} |\n| Instrument | ${R.RULESET.instrument} |\n| Compilation | ${R.RULESET.compilation} |\n| Sources checked | ${R.RULESET.verified} (legislation.gov.au, latest version page) |\n| Generated | ${new Date().toISOString()} from \`app/rules.js\` |\n\n`;
md += `This file is generated from the production code. It is an estimate of sea service only, not AMSA approval and not a decision on certificate eligibility.\n\n`;
md += `## 1. How an entry is assessed for a ticket\n\nEach entry is put in one bucket for each ticket: **qualifying**, **pending** (cannot be confirmed yet, never credited) or **excluded** (does not count for that ticket; the record is kept). Checks run in this order and the first one that decides stops the rest:\n\n`;
md += [
 '**Days valid:** days + short-period hours (each calendar date capped at 8 hours, 8 hours = 1 day; Sch 4, 4.2(2)-(4)). NaN, infinite or negative = not counted.',
 '**Duty:** must be a counting duty for the pathway. Duties needing AMSA confirmation (e.g. GPH for deck tickets) are pending.',
 '**Age (Sch 4, 4.2(5)):** with a date of birth on file, service under 14 is excluded; at 14-15 it counts only for Coxswain 1, Coxswain 2 and MED 3. An entry spanning the birthday is pending. Without a date of birth, age is not checked.',
 '**Commercial status:** missing = pending where it matters. Military or other = pending (needs AMSA recognition, Sch 4, 4.3). Recreational counts only where Schedule 3 allows it.',
 '**Vessel length / power:** missing or invalid (non-numeric, zero or less, length over 400 m, power over 200,000 kW) = pending; below the minimum = excluded.',
 '**Inboard diesel** (MED 2, MED 1, Engineer Class 3): propulsion or fuel missing = pending; not inboard or not diesel = excluded.',
 '**Mode of operation (Sch 4, 4.2(6)-(7)):** underway, at anchor with an anchor watch, or freeing from aground = operational. Otherwise it counts only under the allowance: 15% of required days for deck certificates (deck or refit work), 33% for engineering certificates (engine or refit work), none for GPH / Coxswain / Sailing Master ("dual certificates"). Engine-work-alongside for a deck ticket, or deck-work-alongside for an engineering ticket = pending. Navigational watch must be underway or freeing from aground.',
 '**Prerequisite held during service:** for pathways that require it, service before the issue date is excluded; an entry spanning the date, a held qualification without a date, or an entry without dates = pending. If the user marks the issue date as "Not sure", those days count but are reported separately as an estimate (`assumed`) and labelled as such in the app until a date is entered.',
 '**Dual role (Sch 4, 4.2(8)-(9)):** days linked between two entries are counted once within a ticket. Credit across a deck and an engineering ticket at the same time needs a vessel of 750 kW or less and a dual certificate, or a deck and an engineering certificate, held at the time; otherwise those days are pending.',
 '**Caps applied together:** qualifying days are allocated under the not-underway allowance and the Master <24m non-commercial limit (half of 360) at the same time, so overlapping days are not subtracted twice.',
 '**Minimums:** a pathway with an "of which" minimum (watch days, OOW days, inboard diesel days) is met only when both the total and the minimum are met. Days still needed = the larger shortfall.'
].map((x, i) => `${i + 1}. ${x}`).join('\n') + '\n\n';
md += `## 2. Vocabulary\n\n**Duties (Form 771 codes; C3 is separate so Grade 3 is not treated as Grade 1/2):**\n\n| Code | Name | Capacity |\n|---|---|---|\n` + R.DUTIES.map(d => `| ${d.code} | ${d.name} | ${d.cap} |`).join('\n') + '\n\n';
md += `**Modes:** ` + R.MODES.map(m => `${m.code} = ${m.name}${m.operational ? ' (operational)' : ' (not underway)'}`).join('; ') + '.\n\n';
md += `**Operation:** ` + R.OPS.map(o => `${o.code} = ${o.name}`).join('; ') + `. **Propulsion:** ` + R.PROPULSION.map(o => `${o.code} = ${o.name}`).join('; ') + `. **Fuel:** ` + R.FUELS.map(o => `${o.code} = ${o.name}`).join('; ') + '.\n\n';
md += `**Certificate classes:** deck ${R.DECK_CERTS.join(', ')}; engineering ${R.ENG_CERTS.join(', ')}; dual ${R.DUAL_CERTS.join(', ')}. Other qualifications users can record with an issue date: ` + R.EXTRA_QUALS.map(q => q.name).join('; ') + '.\n\n';
md += `## 3. Tickets and pathways\n\n`;
R.TICKETS.forEach(t => {
  md += `### ${t.name} (\`${t.id}\`)\nClass: ${t.cls}. Not-underway allowance: ${t.nu ? (t.nu * 100) + '% of required days' : 'none'}.\n\n`;
  t.pathways.forEach(p => {
    md += `**Pathway: ${p.label}** (\`${p.id}\`)\n\n`;
    if (p.zero) { md += `- No sea service required.\n`; }
    else {
      md += `- Days: ${yn(p.req.with)} with an AMSA task book; ${yn(p.req.without)} without.\n`;
      md += `- Counting duties: ${p.any ? 'any duty' : (p.count || []).map(dn).join(', ')}${(p.pending || []).length ? `. Pending: ${p.pending.map(dn).join(', ')}` : ''}${(p.pendingWith || []).length ? `. Pending on the task-book pathway: ${p.pendingWith.map(dn).join(', ')}` : ''}\n`;
      md += `- Vessel: ${[p.minLength ? `length ≥ ${p.minLength} m` : null, p.minPower ? `power ≥ ${p.minPower} kW` : null, p.inboardDiesel ? 'inboard diesel' : null].filter(Boolean).join('; ') || 'no length/power rule'}\n`;
      md += `- Commercial: ${p.comm === 'always' ? 'required' : p.comm === 'with' ? 'required with a task book; without one recreational also counts' : 'commercial or recreational'}${p.nonCommMax ? `; without a task book non-commercial counts up to ${p.nonCommMax * 100}%` : ''}. Military / other: pending.\n`;
      if (p.navOnly) md += `- All days must be navigational watch while operational.\n`;
      if (p.prereq) md += `- Must be served while holding: ${p.prereqLabel} (\`${p.prereq.join('`, `')}\`)\n`;
      if (p.sub) md += `- Of which at least ${p.sub.req.with} (task book) / ${p.sub.req.without} (no task book): ${p.sub.label} — duties ${p.sub.duties.map(dn).join(', ')}${p.sub.navOnly ? ', operational navigation only' : ''}${p.sub.inboardDiesel ? ', inboard diesel only (missing propulsion/fuel does not count)' : ''}\n`;
    }
    if (p.extra) md += `- Also: ${p.extra}\n`;
    md += `- Source as encoded: ${p.source}\n\n`;
  });
  if (MO[t.id]) md += `> **Marine Order 505, Schedule 3 (verbatim):** ${MO[t.id]}\n\n`;
});
md += `## 4. Marine Order 505, Schedule 4 (verbatim)\n\n> ${MO.__s4}\n\n`;
md += `## 5. Regression tests (run against app/rules.js at export time)\n\n${results.filter(r => r.pass).length} of ${results.length} passed.\n\n| Result | Test |\n|---|---|\n` + results.map(r => `| ${r.pass ? 'PASS' : '**FAIL** (actual ' + JSON.stringify(r.actual) + ')'} | ${r.name} |`).join('\n') + '\n\n';
md += `## 6. Unresolved interpretations (held as pending until AMSA confirms in writing)\n\n` + [
 'Which GPH duties are a "deck capacity" (pending for Coxswain 1, Master Inland, Master <24m, <45m, <100m).',
 'Whether deck-and-engineering (DE) duties meet "working in a deck capacity" on the task-book pathways of Master Inland and Master <24m (pending there).',
 'Which non-watchkeeping duties count toward the Master <45m and <100m totals (the app counts D and DE as deck capacity).',
 'Whether "at anchor with an anchor watch" should be recorded as VU on Form 771 (the app prints VU).',
 'Engine work alongside for deck tickets, and deck work alongside for engineering tickets (pending).',
 'Electronic logbook approval and electronic signatures beyond Form 771 (not claimed).',
 'Recognition of military or other service under Sch 4, 4.3 (pending, never auto-credited).'
].map(x => `- ${x}`).join('\n') + '\n\n';
md += `## 7. Known limits\n\n` + [
 'Days entered as whole days on a date range are not checked against the 8-hour cap per date; only hours entered as hours are capped per date.',
 'Entries spanning a prerequisite issue date are held as pending rather than split.',
 'Without a date of birth on file, age rules are not applied.',
 'Discounting of service under Sch 4, 4.5 is at AMSA\'s discretion and not modelled.',
 'Non-sea-service requirements (course, medical, first aid, radio, final assessment, English, issue age) are listed in the app but not assessed.'
].map(x => `- ${x}`).join('\n') + '\n\n';
md += `## 8. Production evaluator code (app/rules.js, verbatim)\n\n\`\`\`js\n${code}\n\`\`\`\n`;
fs.writeFileSync(path.join(root, 'docs', 'RULESET.md'), md);
process.stdout.write('Wrote docs/RULESET.md (' + md.length + ' chars), tests ' + results.filter(r => r.pass).length + '/' + results.length + '\n');
