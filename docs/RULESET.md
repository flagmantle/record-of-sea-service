# Askel ruleset export

| | |
|---|---|
| Ruleset version | 2026.12.16-1 |
| Instrument | Marine Order 505 (Certificates of competency — national law) 2022 (F2022L00423) |
| Compilation | F2025C00646, compilation No. 2, in force from 1 June 2025, no unincorporated amendments |
| Sources checked | 2026-12-14 (legislation.gov.au, latest version page) |
| Generated | 2026-12-16T09:25:35.860Z from `app/rules.js` |

This file is generated from the production code. It is an estimate of sea service only, not AMSA approval and not a decision on certificate eligibility.

## 1. How an entry is assessed for a ticket

Each entry is put in one bucket for each ticket: **qualifying**, **pending** (cannot be confirmed yet, never credited) or **excluded** (does not count for that ticket; the record is kept). Checks run in this order and the first one that decides stops the rest:

1. **Days valid:** days + short-period hours (each calendar date capped at 8 hours, 8 hours = 1 day; Sch 4, 4.2(2)-(4)). NaN, infinite or negative = not counted.
2. **Duty:** must be a counting duty for the pathway. Duties needing AMSA confirmation (e.g. GPH for deck tickets) are pending.
3. **Age (Sch 4, 4.2(5)):** with a date of birth on file, service under 14 is excluded; at 14-15 it counts only for Coxswain 1, Coxswain 2 and MED 3. An entry spanning the birthday is pending. Without a date of birth, age is not checked.
4. **Commercial status:** missing = pending where it matters. Military or other = pending (needs AMSA recognition, Sch 4, 4.3). Recreational counts only where Schedule 3 allows it.
5. **Vessel length / power:** missing or invalid (non-numeric, zero or less, length over 400 m, power over 200,000 kW) = pending; below the minimum = excluded.
6. **Inboard diesel** (MED 2, MED 1, Engineer Class 3): propulsion or fuel missing = pending; not inboard or not diesel = excluded.
7. **Mode of operation (Sch 4, 4.2(6)-(7)):** underway, at anchor with an anchor watch, or freeing from aground = operational. Otherwise it counts only under the allowance: 15% of required days for deck certificates (deck or refit work), 33% for engineering certificates (engine or refit work), none for GPH / Coxswain / Sailing Master ("dual certificates"). Engine-work-alongside for a deck ticket, or deck-work-alongside for an engineering ticket = pending. Navigational watch must be underway or freeing from aground.
8. **Prerequisite held during service:** for pathways that require it, service before the issue date is excluded; an entry spanning the date, a held qualification without a date, or an entry without dates = pending. If the user marks the issue date as "Not sure", those days count but are reported separately as an estimate (`assumed`) and labelled as such in the app until a date is entered.
9. **Dual role (Sch 4, 4.2(8)-(9)):** days linked between two entries are counted once within a ticket. Credit across a deck and an engineering ticket at the same time needs a vessel of 750 kW or less and a dual certificate, or a deck and an engineering certificate, held at the time; otherwise those days are pending.
10. **Caps applied together:** qualifying days are allocated under the not-underway allowance and the Master <24m non-commercial limit (half of 360) at the same time, so overlapping days are not subtracted twice.
11. **Minimums:** a pathway with an "of which" minimum (watch days, OOW days, inboard diesel days) is met only when both the total and the minimum are met. Days still needed = the larger shortfall.

## 2. Vocabulary

**Duties (Form 771 codes; C3 is separate so Grade 3 is not treated as Grade 1/2):**

| Code | Name | Capacity |
|---|---|---|
| D | Deck work | deck |
| GPH | General purpose hand | gph |
| INW | In charge of navigation watch / officer of watch | deck |
| C | Coxswain grade 1 or 2 | deck |
| C3 | Coxswain grade 3 | deck |
| DE | Deck and engineering | both |
| EIC | Engineer in charge | eng |
| EW | Engineer watchkeeper | eng |
| E/ED | Engineer or engine driver | eng |
| AE/ED | Assistant to engineer or engine driver | eng |
| AEIC | Assistant to engineer in charge | eng |

**Modes:** VU = Underway (operational); VA = At anchor with someone on anchor watch (operational); VG = Freeing the vessel from aground (operational); NUA = At anchor, no anchor watch (not underway); NUD = Not underway – deck or refit work (not underway); NUE = Not underway – engine or refit work (not underway).

**Operation:** C = Commercial; R = Recreational; M = Military / defence; O = Other. **Propulsion:** I = Inboard; O = Outboard; S = Steam. **Fuel:** D = Diesel; P = Petrol; E = Electric; X = Other.

**Certificate classes:** deck inland, master24, master45, master100; engineering med3, med2, med1, eng3; dual gph, cox3, cox2, cox1, sailcoastal, sailoffshore. Other qualifications users can record with an issue date: Mate <80m NC; Master <35m NC (old); Workshop skills equivalent qualification; Engineer Watchkeeper (Navigation Act seafarer certificate); Non-command seafarer certificate (e.g. Watchkeeper Deck, Chief Mate).

## 3. Tickets and pathways

### General Purpose Hand (GPH) NC (`gph`)
Class: dual. Not-underway allowance: none.

**Pathway: Standard** (`std`)

- Days: 5 with an AMSA task book; 5 without.
- Counting duties: any duty
- Vessel: no length/power rule
- Commercial: required. Military / other: pending.
- Source as encoded: Sch 3: at least 5 days qualifying sea service on a commercial vessel.

> **Marine Order 505, Schedule 3 (verbatim):** General Purpose Hand NC Eligibility requirement General Purpose Hand course at certificate 1 level Sea service requirement At least 5 days qualifying sea service on a commercial vessel

### Coxswain Grade 3 NC (`cox3`)
Class: dual. Not-underway allowance: none.

**Pathway: Approved course (no sea service)** (`course`)

- No sea service required.
- Source as encoded: Sch 3 items (a), (b), (e): Australian Sailing Powerboat Handling, RYA level 2 Powerboat, or MARI003 + MARK007 + MARN008.

**Pathway: Recreational licence + 1 commercial day** (`licence`)

- Days: 1 with an AMSA task book; 1 without.
- Counting duties: any duty
- Vessel: no length/power rule
- Commercial: required. Military / other: pending.
- Also: Also needs a state or territory recreational vessel licence and a declaration on the approved form (AMSA 1882).
- Source as encoded: Sch 3 item (d): licence, at least 1 day qualifying sea service on a commercial vessel, and a declaration on the approved form.

**Pathway: Low complexity training before 1 Jan 2023** (`pre2023`)

- No sea service required.
- Source as encoded: Sch 3 item (c): training and final practical assessment under the Low complexity duties exemption completed before 1 January 2023.

> **Marine Order 505, Schedule 3 (verbatim):** Coxswain Grade 3 NC Eligibility requirements Any one of the following: (a) Australian Sailing Powerboat Handling course; (b) RYA level 2 Powerboat course; (c) completion before 1 January 2023 of training and final practical assessment in accordance with Marine Safety (Low complexity duties) Exemption 2020 for the performance of low complexity duties; (d) each of the following: a licence, issued by a State or Territory, to operate a recreational vessel; at least 1 day qualifying sea service on a commercial vessel; a declaration on the approved form; (e) each of the following courses from the MAR Maritime Training Package, or a course developed as part of the MAR Maritime Training Package to cover the same skills: MARI003 Comply with regulations to ensure safe operation of a vessel up to 12 metres; MARK007 Handle a vessel up to 12 metres; MARN008 Apply seamanship skills aboard a vessel up to 12 metres.

### Coxswain Grade 2 NC (`cox2`)
Class: dual. Not-underway allowance: none.

**Pathway: Standard** (`std`)

- Days: 10 with an AMSA task book; 50 without.
- Counting duties: any duty
- Vessel: no length/power rule
- Commercial: commercial or recreational. Military / other: pending.
- Source as encoded: Sch 3: 10 days (task book) or 50 days, on a commercial or recreational vessel.

> **Marine Order 505, Schedule 3 (verbatim):** Coxswain Grade 2 NC Eligibility requirements 1. Coxswain Grade 2 course at certificate 1 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 10 days qualifying sea service on a commercial or recreational vessel Without AMSA approved task book : At least 50 days qualifying sea service on a commercial or recreational vessel

### Coxswain Grade 1 NC (`cox1`)
Class: dual. Not-underway allowance: none.

**Pathway: Standard** (`std`)

- Days: 30 with an AMSA task book; 150 without.
- Counting duties: D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2), C3 (Coxswain grade 3). Pending: GPH (General purpose hand)
- Vessel: length ≥ 5 m
- Commercial: required with a task book; without one recreational also counts. Military / other: pending.
- Source as encoded: Sch 3: 30 days (task book) on a commercial vessel ≥5 m, or 150 days on a commercial or recreational vessel ≥5 m, in a deck capacity or a deck and engineering capacity.

> **Marine Order 505, Schedule 3 (verbatim):** Coxswain Grade 1 NC Eligibility requirements 1. Coxswain Grade 1 course at certificate 2 level 2. Short Range Operator Certificate of Proficiency issued by ACMA (or higher qualification) 3. Final assessment Sea service requirement With AMSA approved task book : At least 30 days qualifying sea service on a commercial vessel ≥5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity Without AMSA approved task book : At least 150 days qualifying sea service on a commercial or recreational vessel ≥5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master (Inland Waters) NC (`inland`)
Class: deck. Not-underway allowance: 15% of required days.

**Pathway: Standard** (`std`)

- Days: 60 with an AMSA task book; 120 without.
- Counting duties: D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2), C3 (Coxswain grade 3). Pending: GPH (General purpose hand). Pending on the task-book pathway: DE (Deck and engineering)
- Vessel: length ≥ 7.5 m
- Commercial: required with a task book; without one recreational also counts. Military / other: pending.
- Source as encoded: Sch 3: 60 days (task book) on a commercial vessel ≥7.5 m in a deck capacity, or 120 days on a commercial or recreational vessel ≥7.5 m in a deck capacity or deck and engineering capacity.

> **Marine Order 505, Schedule 3 (verbatim):** Master (Inland waters) NC Eligibility requirements 1. Master (Inland waters) NC course at certificate 3 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 60 days qualifying sea service on a commercial vessel ≥7.5 m long working in a deck capacity Without AMSA approved task book : At least 120 days qualifying sea service on a commercial or recreational vessel ≥7.5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master <24m NC (`master24`)
Class: deck. Not-underway allowance: 15% of required days.

**Pathway: Standard** (`std`)

- Days: 120 with an AMSA task book; 360 without.
- Counting duties: D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2), C3 (Coxswain grade 3). Pending: GPH (General purpose hand). Pending on the task-book pathway: DE (Deck and engineering)
- Vessel: length ≥ 7.5 m
- Commercial: required with a task book; without one recreational also counts; without a task book non-commercial counts up to 50%. Military / other: pending.
- Source as encoded: Sch 3: 120 days (task book) on a commercial vessel ≥7.5 m in a deck capacity, or 360 days on a vessel ≥7.5 m (at least half on a commercial vessel) in a deck capacity or deck and engineering capacity.

> **Marine Order 505, Schedule 3 (verbatim):** Master <24 m NC Eligibility requirements 1. Masters <24 m course at certificate 3 level 2. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 3. Final assessment Sea service requirement With AMSA approved task book : At least 120 days qualifying sea service on a commercial vessel ≥7.5 m long working in a deck capacity Without AMSA approved task book : At least 360 days qualifying sea service on a vessel ≥7.5 m long (of which at least half must be on a commercial vessel), working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master <45m NC (`master45`)
Class: deck. Not-underway allowance: 15% of required days.

**Pathway: Holding Master <24m or Mate <80m** (`std`)

- Days: 180 with an AMSA task book; 360 without.
- Counting duties: D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch). Pending: GPH (General purpose hand)
- Vessel: length ≥ 12 m
- Commercial: required. Military / other: pending.
- Must be served while holding: Master <24m NC or Mate <80m NC (`master24`, `mate80`)
- Of which at least 120 (task book) / 240 (no task book): In Charge of a Navigational Watch (INW) — duties INW (In charge of navigation watch / officer of watch), operational navigation only
- Source as encoded: Sch 3: 180 days (task book) or 360 days on a commercial vessel ≥12 m while holding Master <24 m NC or Mate <80 m NC, including 120 / 240 days as person in charge of a navigational watch.

> **Marine Order 505, Schedule 3 (verbatim):** Master <45 m NC Eligibility requirements 1. Master <24 m NC or Mate <80 m NC certificate of competency 2. Master <45 m course at certificate 4 level 3. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 4. Final assessment Sea service requirement With AMSA approved task book : At least 180 days qualifying sea service on a commercial vessel ≥12 m long while holding a Master <24 m NC certificate or a Mate <80 m NC certificate including 120 days as person in charge of a navigational watch Without AMSA approved task book : At least 360 days qualifying sea service on a commercial vessel ≥12 m long while holding a Master <24 m NC certificate or a Mate <80 m NC certificate including 240 days as person in charge of a navigational watch

### Master <100m NC (`master100`)
Class: deck. Not-underway allowance: 15% of required days.

**Pathway: Holding Master <45m** (`m45`)

- Days: 180 with an AMSA task book; 360 without.
- Counting duties: D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch). Pending: GPH (General purpose hand)
- Vessel: length ≥ 24 m
- Commercial: required. Military / other: pending.
- Must be served while holding: Master <45m NC (or the old Master <35m NC) (`master45`, `master35`)
- Of which at least 120 (task book) / 120 (no task book): Officer of the Watch (INW) — duties INW (In charge of navigation watch / officer of watch), operational navigation only
- Source as encoded: Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel ≥24 m while holding Master <45 m NC, including 120 days as officer of the watch on a commercial vessel ≥24 m.

**Pathway: Holding Mate <80m or a non-command certificate** (`mate`)

- Days: 360 with an AMSA task book; 720 without.
- Counting duties: INW (In charge of navigation watch / officer of watch)
- Vessel: length ≥ 24 m
- Commercial: required. Military / other: pending.
- All days must be navigational watch while operational.
- Must be served while holding: Mate <80m NC or a non-command seafarer certificate (`mate80`, `noncommand`)
- Source as encoded: Sch 3 (b): 360 days (task book) or 720 days as officer of the watch on a commercial vessel ≥24 m while holding Mate <80 m NC or a non-command seafarer certificate.

> **Marine Order 505, Schedule 3 (verbatim):** Master <100 m NC Eligibility requirements 1. Master <35 m NC, Master <45 m NC, or Mate <80 m NC certificate of competency 2. Master <100 m course at diploma level 3. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 4. Final assessment Sea service requirement With AMSA approved task book : Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel ≥24 m long while holding a Master <45 m NC certificate including 120 days as officer of the watch on a commercial vessel ≥24 m; (b) at least 360 days qualifying sea service as officer of the watch on a commercial vessel ≥24 m long while holding a Mate <80 m NC or a non command seafarer certificate. Without AMSA approved task book : Either of the following: (a) at least 360 days qualifying sea service on a commercial vessel ≥24 m long while holding a Master <45 m NC certificate including 120 days as officer of the watch on a commercial vessel ≥24 m; (b) at least 720 days qualifying sea service as officer of the watch on a commercial vessel ≥24 m long while holding a Mate <80 m NC or a non command seafarer certificate. Note The following seafarer certificates are non command: Watchkeeper Deck <500 GT Watchkeeper Deck <3000 GT (Yachts) Watchkeeper Deck Chief Mate <3000 GT (Yachts) Chief Mate <3000 GT Chief Mate

### Sailing Master Coastal NC (`sailcoastal`)
Class: dual. Not-underway allowance: none.

**Pathway: Qualification only** (`qual`)

- No sea service required.
- Source as encoded: Sch 3: commercially endorsed RYA Yachtmaster Coastal, SROCP or higher, and one of the listed engine or powerboat qualifications. No sea service requirement.

> **Marine Order 505, Schedule 3 (verbatim):** Sailing Master Coastal NC Eligibility requirement 1. Commercially endorsed RYA Yachtmaster Coastal certificate 2. Short Range Operator Certificate of Proficiency issued by ACMA (or higher qualification) 3. Any one of the following: (a) Coxswain Grade 1 NC certificate of competency; (b) Marine Engine Driver Grade 3 certificate of competency; (c) MAR Maritime Training Package MARC037 Operate inboard and outboard motors, or a course developed as part of the MAR Maritime Training Package to cover the same skills ; (d) RYA Diesel Engine course and the Australian Sailing Powerboat Handling course; (e) The RYA Diesel Engine course and the RYA level 2 Powerboat course

### Sailing Master Offshore NC (`sailoffshore`)
Class: dual. Not-underway allowance: none.

**Pathway: Qualification only** (`qual`)

- No sea service required.
- Source as encoded: Sch 3: commercially endorsed RYA Yachtmaster Offshore or Yachtmaster Ocean, LROCP or higher, and one of the listed engine or powerboat qualifications. No sea service requirement.

> **Marine Order 505, Schedule 3 (verbatim):** Sailing Master Offshore NC Eligibility requirements 1. Commercially endorsed RYA Yachtmaster Offshore or Yachtmaster Ocean certificate 2. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 3. Any one of the following: (a) Coxswain Grade 1 NC certificate of competency; (b) Marine Engine Driver Grade 3 certificate of competency; (c) MAR Maritime Training Package MARC037 Operate inboard and outboard motors, or a course developed as part of the MAR Maritime Training Package to cover the same skills; (d) RYA Diesel Engine course and the Australian Sailing Powerboat Handling course; (e) The RYA Diesel Engine course and the RYA level 2 Powerboat course.

### Marine Engine Driver Grade 3 NC (`med3`)
Class: eng. Not-underway allowance: 33% of required days.

**Pathway: Standard** (`std`)

- Days: 20 with an AMSA task book; 60 without.
- Counting duties: GPH (General purpose hand), C (Coxswain grade 1 or 2), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 75 kW
- Commercial: required. Military / other: pending.
- Of which at least 10 (task book) / 30 (no task book): On vessels with inboard diesel engines — duties GPH (General purpose hand), C (Coxswain grade 1 or 2), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge), inboard diesel only (missing propulsion/fuel does not count)
- Source as encoded: Sch 3: 20 days (task book) or 60 days on a commercial vessel ≥75 kW, including 10 / 30 days on a vessel with an inboard diesel engine, as a general purpose hand, Coxswain Grade 1 or 2, or assistant to a marine engine driver, chief engineer or second engineer.

> **Marine Order 505, Schedule 3 (verbatim):** Marine Engine Driver Grade 3 NC Eligibility requirements 1. Marine Engine Driver 3 course at certificate 2 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 20 days qualifying sea service on a commercial vessel with propulsion power ≥75 kW that includes at least 10 days on a vessel with an inboard diesel engine. Without AMSA approved task book : At least 60 days qualifying sea service on a commercial vessel with propulsion power ≥75 kW that includes at least 30 days on a vessel with an inboard diesel engine. In each case the qualifying sea service must be completed while performing duties as a general purpose hand (whether certificated or not), Coxswain Grade 1 NC, Coxswain Grade 2 NC, assistant to a marine engine driver, chief engineer or second engineer.

### Marine Engine Driver Grade 2 NC (`med2`)
Class: eng. Not-underway allowance: 33% of required days.

**Pathway: Standard** (`std`)

- Days: 180 with an AMSA task book; 360 without.
- Counting duties: GPH (General purpose hand), E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 150 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Source as encoded: Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel with inboard diesel propulsion ≥150 kW, as a general purpose hand, engineer, marine engine driver, or assistant to a marine engine driver, chief engineer or second engineer.

**Pathway: Holding a workshop skills equivalent** (`workshop`)

- Days: 90 with an AMSA task book; 180 without.
- Counting duties: GPH (General purpose hand), E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 150 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: a workshop skills equivalent qualification (`workshop`)
- Source as encoded: Sch 3 (b): 90 days (task book) or 180 days on a commercial vessel with inboard diesel propulsion ≥150 kW while holding a workshop skills equivalent qualification.

> **Marine Order 505, Schedule 3 (verbatim):** Marine Engine Driver Grade 2 NC Eligibility requirements 1. Marine Engine Driver 2 course at certificate 3 level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW; (b) at least 90 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW while holding a workshop skills equivalent qualification. Without AMSA approved task book : Either of the following: (a) at least 360 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW; (b) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW while holding a workshop skills equivalent qualification. In each case the qualifying sea service must be completed while performing duties as a general purpose hand (whether certificated or not), an engineer, a marine engine driver, an assistant to a marine engine driver, an assistant to a chief engineer or second engineer.

### Marine Engine Driver Grade 1 NC (`med1`)
Class: eng. Not-underway allowance: 33% of required days.

**Pathway: Holding MED 2** (`med2`)

- Days: 120 with an AMSA task book; 240 without.
- Counting duties: E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 375 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: Marine Engine Driver Grade 2 NC (`med2`)
- Source as encoded: Sch 3 (a): 120 days (task book) or 240 days on a commercial vessel with inboard diesel engines ≥375 kW while holding MED 2 NC, as an engineer, marine engine driver, chief or second engineer, or assisting one.

**Pathway: Holding a workshop skills equivalent** (`workshop`)

- Days: 90 with an AMSA task book; 180 without.
- Counting duties: E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 375 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: a workshop skills equivalent qualification (`workshop`)
- Source as encoded: Sch 3 (b): 90 days (task book) or 180 days on a commercial vessel with inboard diesel propulsion ≥375 kW while holding a workshop skills equivalent qualification.

> **Marine Order 505, Schedule 3 (verbatim):** Marine Engine Driver Grade 1 NC Eligibility requirements 1. Marine Engine Driver 1 course at certificate 4 level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 120 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥375 kW, while holding a Marine Engine Driver Grade 2 NC certificate of competency; (b) at least 90 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥375 kW while holding a workshop skills equivalent qualification. Without AMSA approved task book : Either of the following: (a) at least 240 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥375 kW, while holding a Marine Engine Driver Grade 2 NC certificate of competency; (b) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥375 kW while holding a workshop skills equivalent qualification. In each case the qualifying sea service must be completed while: (a) performing duties as an engineer, marine engine driver, chief engineer or second engineer; or (b) assisting a marine engine driver, chief engineer or second engineer in the performance of tasks appropriate to the certificate.

### Engineer Class 3 NC (`eng3`)
Class: eng. Not-underway allowance: 33% of required days.

**Pathway: Holding MED 1** (`med1`)

- Days: 180 with an AMSA task book; 360 without.
- Counting duties: E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 400 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: Marine Engine Driver Grade 1 NC (`med1`)
- Source as encoded: Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel with inboard diesel engines ≥400 kW while holding MED 1 NC.

**Pathway: Holding a workshop skills equivalent** (`workshop`)

- Days: 120 with an AMSA task book; 240 without.
- Counting duties: E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 400 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: a workshop skills equivalent qualification (`workshop`)
- Source as encoded: Sch 3 (b): 120 days (task book) or 240 days on a commercial vessel with inboard diesel engines ≥400 kW while holding a workshop skills equivalent qualification.

**Pathway: Holding Engineer Watchkeeper (no task book)** (`ew`)

- Days: not available with an AMSA task book; 90 without.
- Counting duties: E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge)
- Vessel: power ≥ 400 kW; inboard diesel
- Commercial: required. Military / other: pending.
- Must be served while holding: an Engineer Watchkeeper seafarer certificate (Navigation Act) (`ew`)
- Source as encoded: Sch 3, without task book (c): 90 days on a commercial vessel with inboard diesel engines ≥400 kW while holding an Engineer Watchkeeper seafarer certificate issued under the Navigation Act.

> **Marine Order 505, Schedule 3 (verbatim):** Engineer Class 3 NC Eligibility requirements 1. Engineer Class 3 course at diploma level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a Marine Engine Driver Grade 1 NC qualification; (b) at least 120 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a workshop skills equivalent qualification; Without AMSA approved task book : Any one of the following: (a) at least 360 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a Marine Engine Driver Grade 1 NC qualification; (b) at least 240 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a workshop skills equivalent qualification; (c) at least 90 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding an Engineer Watchkeeper seafarer certificate issued under the Navigation Act. In each case the qualifying sea service must be completed while: (a) performing duties as an engineer, marine engine driver, chief engineer or second engineer; or (b ) assisting a marine engine driver, chief engineer or second engineer in the performance of tasks appropriate to the certificate. Note The skills and knowledge relevant to the duties and functions of the above certificates are set out in the AMSA document MO 505 Certificates of Competency Skills and Knowledge — see the AMSA website at http://www.amsa.gov.au

## 4. Marine Order 505, Schedule 4 (verbatim)

> Schedule 4 Calculating qualifying sea service (subsection 10 (1)) 4.1 Terms for calculating qualifying sea service In clause 4.2: underway means when the vessel is not: (a) at anchor; or (b) made fast to the shore; or (c) aground. watchkeeping duties means the duties of a master, chief mate or deck watchkeeper in charge of a navigational watch. Note Other terms used in clause 4.2 are defined in section 4 including: deck capacity, deck certificate, dual certificate and engineering certificate. 4.2 Calculation of qualifying sea service (1) Qualifying sea service is measured in hours spent performing the tasks appropriate to the kind of certificate to which it applies. (2) For qualifying sea service, a day is 8 hours. (3) Hours of service less than 8 in a day may be added to hours of service less than 8 in any other day. Example 3 hours worked on Tuesday, 3 hours worked on Thursday and 3 hours worked on Saturday may be added together to make 1 day of qualifying sea service. The remaining hour may be used to add to further hours subsequently accumulated. (4) However, hours of service more than 8 in a calendar day do not count towards qualifying sea service. (5) Sea service performed by a person when the person is less than 16 years old may be counted as qualifying sea service: (a) only for a Coxswain Grade 1 or 2, or a Marine Engine Driver Grade 3 certificate; and (b) only if the person was at least 14 years old when the sea service was performed. (6) Qualifying sea service must be accrued on a vessel that is: (a) underway; or (b) at anchor with a person on anchor watch; or (c) being manoeuvred to free it from being aground. (7) However: (a) for a deck certificate — up to 15% of the required sea service may be accrued on a vessel that is not mentioned in subclause (6) while the applicant is performing duties in a deck capacity or undertaking refitting work; and (b) for an engineering certificate — up to 33% of the required sea service may be accrued on a vessel that is not mentioned in subclause (6) while the applicant is performing duties in an engineering capacity or undertaking refitting work. (8) A person who holds a dual certificate, and performs sea service in a dual role on a vessel with propulsion power ≤750 kW, may count that sea service as qualifying sea service for one or more of the following: (a) a dual certificate; (b) a deck certificate; (c) an engineering certificate. (9) A person who holds both a deck certificate and an engineering certificate, and performs sea service in a dual role on a vessel with propulsion power ≤750 kW, may count that sea service as qualifying sea service for one or both of the following: (a) a deck certificate; (b) an engineering certificate. 4.3 Recognition of other kinds of service The National Regulator may recognise qualifying sea service, in capacities or trades or on kinds of vessels, that is not recognised by this Marine Order as qualifying sea service according to its equivalence to: (a) the duration and frequency of voyages or refits; and (b) the kind of duties performed and their duration and frequency; and (c) the level of responsibility during the sea service; and (d) the relevance of the sea service to the certificate of competency applied for. Example Service on defence vessels Note For further information — see the AMSA website at http://www.amsa.gov.au . 4.4 Evidence (1) The applicant must give the National Regulator evidence of sea service accrual. (2) Evidence of sea service accrual must include the following: (a) vessel name; (b) vessel identification number; (c) vessel measured length; (d) kind of vessel; (e) area of operation; (f) duties performed; (g) propulsion type; (h) number of engines; (i) propulsion power of each engine; (j) total propulsion power (in kilowatts); (k) number of days at sea; (l) hours worked each day; (m) any other matter mentioned on the AMSA website. Note The AMSA website is at http://www.amsa.gov.au . (3) Without limiting subclause (1), the applicant may provide evidence in the following ways: (a) a declaration, in a form acceptable to the National Regulator; (b) a sea service log book approved in writing by the National Regulator or an AMSA approved task book; (c) a letter from the operator, owner, master or chief engineer of a vessel detailing the sea service accrued by the applicant. 4.5 Discounting service If the National Regulator considers that a period of qualifying sea service was completed at a time that is, or in circumstances that are, of little or no relevance to the certificate of competency for which the applicant applies, the National Regulator may discount all or part of the service.

## 5. Regression tests (run against app/rules.js at export time)

51 of 51 passed.

| Result | Test |
|---|---|
| PASS | Master 45m: service before Master <24m issued is excluded |
| PASS | Master 45m: unknown vessel length is pending, not qualifying |
| PASS | Master 45m (task book): 100 INW + 20 alongside INW + 60 deck = total 180 but watch 100/120, not met |
| PASS | Master 45m: 120 deck + 240 INW = met |
| PASS | Master 45m: coxswain days do not count |
| PASS | Master 45m: GPH days held as pending (AMSA to confirm) |
| PASS | Master 45m: entry spanning the prerequisite date is pending |
| PASS | Master 45m: prerequisite held with no date is pending |
| PASS | Master 45m: prerequisite not held is excluded |
| PASS | Master 45m: "Not sure" of prerequisite date counts days as an estimate (flagged) |
| PASS | Master 45m: a real date overrides "Not sure" (no estimate flag) |
| PASS | Master 24m (no task book): 300 recreational refit + 60 commercial underway = 114 |
| PASS | Master 24m: missing commercial status is pending |
| PASS | Master 24m: service at age 15 excluded |
| PASS | Master 24m (task book): deck and engineering days pending (task-book pathway says deck capacity) |
| PASS | Master 24m (no task book): deck and engineering days count |
| PASS | Coxswain 3: approved course pathway needs no sea service |
| PASS | Coxswain 3: licence pathway needs 1 commercial day (plus declaration) |
| PASS | Coxswain 3: licence pathway recreational day does not count |
| PASS | Coxswain 2: military service needs recognition (pending, not credited) |
| PASS | Coxswain 2: recreational service counts |
| PASS | Coxswain 1: service aged 13 excluded |
| PASS | Coxswain 1: service aged 15 counts |
| PASS | Coxswain 1: alongside days count for nothing |
| PASS | Coxswain 1: at anchor with anchor watch counts as operational |
| PASS | Coxswain 1: watch and command days count (deck capacity) |
| PASS | MED 3: inboard petrol contributes zero to the diesel minimum |
| PASS | MED 3: Coxswain Grade 3 days alone do not count |
| PASS | MED 3 (task book, 20 days): 7 not-underway days capped at 6.6 |
| PASS | MED 3: 30 inboard diesel + 30 outboard = met |
| PASS | MED 2: inboard electric excluded |
| PASS | MED 2: fuel type missing is pending |
| PASS | MED 2: workshop pathway with task book requires 90 days |
| PASS | MED 2: GPH days count |
| PASS | MED 1: workshop pathway without task book requires 180 days |
| PASS | MED 1: service before MED 2 excluded |
| PASS | Engineer Class 3: Engineer Watchkeeper pathway requires 90 days (no task book only) |
| PASS | Master 100m: Mate <80m pathway (task book) with 180 OOW days still needs 180 |
| PASS | Master 100m: Master <45m pathway 240 deck + 120 OOW = met (360 incl 120 OOW) |
| PASS | Dual role: 750 kW with deck and engineering certificates = simultaneous credit |
| PASS | Dual role: 751 kW is not credited automatically (pending) |
| PASS | Dual role: headline total counts a shared day once |
| PASS | Dual role: ten signed days with unsigned counterpart = ten signed headline days |
| PASS | Dual role: same ten days entered under two duties for one ticket = ten days |
| PASS | NaN days not counted |
| PASS | Infinity days not counted |
| PASS | Negative days not counted |
| PASS | Invalid length is pending |
| PASS | Invalid power is pending |
| PASS | Three separate 3-hour days = 1 day + 1 hour |
| PASS | 12 hours in one calendar day = 1 qualifying day |

## 6. Unresolved interpretations (held as pending until AMSA confirms in writing)

- Which GPH duties are a "deck capacity" (pending for Coxswain 1, Master Inland, Master <24m, <45m, <100m).
- Whether deck-and-engineering (DE) duties meet "working in a deck capacity" on the task-book pathways of Master Inland and Master <24m (pending there).
- Which non-watchkeeping duties count toward the Master <45m and <100m totals (the app counts D and DE as deck capacity).
- Whether "at anchor with an anchor watch" should be recorded as VU on Form 771 (the app prints VU).
- Engine work alongside for deck tickets, and deck work alongside for engineering tickets (pending).
- Electronic logbook approval and electronic signatures beyond Form 771 (not claimed).
- Recognition of military or other service under Sch 4, 4.3 (pending, never auto-credited).

## 7. Known limits

- Days entered as whole days on a date range are not checked against the 8-hour cap per date; only hours entered as hours are capped per date.
- Entries spanning a prerequisite issue date are held as pending rather than split.
- Without a date of birth on file, age rules are not applied.
- Discounting of service under Sch 4, 4.5 is at AMSA's discretion and not modelled.
- Non-sea-service requirements (course, medical, first aid, radio, final assessment, English, issue age) are listed in the app but not assessed.

## 8. Production evaluator code (app/rules.js, verbatim)

```js
/* Askel eligibility engine. One evaluator used by every screen, the tests (tests/rules.test.js) and the ruleset export.
   Source of truth: Marine Order 505 (Certificates of competency — national law) 2022, Schedules 3 and 4,
   compilation F2025C00646 (No. 2, in force 1 June 2025), checked against legislation.gov.au on the date below.
   This is an estimate of sea service only. It is not AMSA approval and does not decide certificate eligibility. */
(function (root) {
  'use strict';

  var RULESET = {
    version: '2026.12.16-1',
    instrument: 'Marine Order 505 (Certificates of competency — national law) 2022 (F2022L00423)',
    compilation: 'F2025C00646, compilation No. 2, in force from 1 June 2025, no unincorporated amendments',
    verified: '2026-12-14'
  };

  // ---- Vocabulary ----
  // Duty codes follow AMSA Form 771. C is "Coxswain Grade 1 or 2" on the form; Grade 3 is kept separate (C3).
  var DUTIES = [
    { code: 'D', name: 'Deck work', cap: 'deck' },
    { code: 'GPH', name: 'General purpose hand', cap: 'gph' },
    { code: 'INW', name: 'In charge of navigation watch / officer of watch', cap: 'deck' },
    { code: 'C', name: 'Coxswain grade 1 or 2', cap: 'deck' },
    { code: 'C3', name: 'Coxswain grade 3', cap: 'deck' },
    { code: 'DE', name: 'Deck and engineering', cap: 'both' },
    { code: 'EIC', name: 'Engineer in charge', cap: 'eng' },
    { code: 'EW', name: 'Engineer watchkeeper', cap: 'eng' },
    { code: 'E/ED', name: 'Engineer or engine driver', cap: 'eng' },
    { code: 'AE/ED', name: 'Assistant to engineer or engine driver', cap: 'eng' },
    { code: 'AEIC', name: 'Assistant to engineer in charge', cap: 'eng' }
  ];
  // Mode of operation. Sch 4, 4.2(6): underway, at anchor with a person on anchor watch, or freeing the vessel from aground
  // are operational. Anything else is "not underway" and only counts under the 4.2(7) allowance.
  var MODES = [
    { code: 'VU', name: 'Underway', operational: true, nav: true },
    { code: 'VA', name: 'At anchor with someone on anchor watch', operational: true, nav: false },
    { code: 'VG', name: 'Freeing the vessel from aground', operational: true, nav: true },
    { code: 'NUA', name: 'At anchor, no anchor watch', operational: false, nu: 'any' },
    { code: 'NUD', name: 'Not underway – deck or refit work', operational: false, nu: 'deck' },
    { code: 'NUE', name: 'Not underway – engine or refit work', operational: false, nu: 'eng' }
  ];
  var OPS = [ { code: 'C', name: 'Commercial' }, { code: 'R', name: 'Recreational' }, { code: 'M', name: 'Military / defence' }, { code: 'O', name: 'Other' } ];
  var PROPULSION = [ { code: 'I', name: 'Inboard' }, { code: 'O', name: 'Outboard' }, { code: 'S', name: 'Steam' } ];
  var FUELS = [ { code: 'D', name: 'Diesel' }, { code: 'P', name: 'Petrol' }, { code: 'E', name: 'Electric' }, { code: 'X', name: 'Other' } ];

  // Qualifications that can be "held while serving". Ticket ids plus certificates the app does not track as goals.
  var EXTRA_QUALS = [
    { id: 'mate80', name: 'Mate <80m NC' },
    { id: 'master35', name: 'Master <35m NC (old)' },
    { id: 'workshop', name: 'Workshop skills equivalent qualification' },
    { id: 'ew', name: 'Engineer Watchkeeper (Navigation Act seafarer certificate)' },
    { id: 'noncommand', name: 'Non-command seafarer certificate (e.g. Watchkeeper Deck, Chief Mate)' }
  ];

  var DECK_CERTS = ['inland', 'master24', 'master45', 'master100'];
  var ENG_CERTS = ['med3', 'med2', 'med1', 'eng3'];
  var DUAL_CERTS = ['gph', 'cox3', 'cox2', 'cox1', 'sailcoastal', 'sailoffshore'];   // s 4 "dual certificate"
  var YOUTH_OK = ['cox1', 'cox2', 'med3'];   // Sch 4, 4.2(5): service at 14 or 15 counts only for these

  var DECK_CAP = ['D', 'DE', 'INW', 'C', 'C3'];
  var ENG_CAP = ['DE', 'AEIC', 'AE/ED', 'E/ED', 'EW', 'EIC'];

  // ---- Tickets and pathways ----
  // req: days required { with: task book, without: no task book }; null = pathway not available that way.
  // count: duties that count; pending: duties that need AMSA's confirmation (held as pending, never credited);
  // pendingWith: extra pending duties on the task-book pathway only.
  // comm: 'always' | 'with' (commercial only on the task-book pathway) | 'never'; rec: recreational allowed when commercial is not required.
  // prereq: qualifications one of which must be held during the service (service before the date is excluded).
  // sub: an "of which" minimum. navOnly: only operational navigation (underway / freeing aground) counts.
  var TICKETS = [
    { id: 'gph', name: 'General Purpose Hand (GPH) NC', group: 'General', cls: 'dual', nu: 0, pathways: [
      { id: 'std', label: 'Standard', req: { with: 5, without: 5 }, any: true, comm: 'always',
        source: 'Sch 3: at least 5 days qualifying sea service on a commercial vessel.' } ] },
    { id: 'cox3', name: 'Coxswain Grade 3 NC', group: 'Deck', cls: 'dual', nu: 0, pathways: [
      { id: 'course', label: 'Approved course (no sea service)', req: { with: 0, without: 0 }, zero: true,
        source: 'Sch 3 items (a), (b), (e): Australian Sailing Powerboat Handling, RYA level 2 Powerboat, or MARI003 + MARK007 + MARN008.' },
      { id: 'licence', label: 'Recreational licence + 1 commercial day', req: { with: 1, without: 1 }, any: true, comm: 'always',
        extra: 'Also needs a state or territory recreational vessel licence and a declaration on the approved form (AMSA 1882).',
        source: 'Sch 3 item (d): licence, at least 1 day qualifying sea service on a commercial vessel, and a declaration on the approved form.' },
      { id: 'pre2023', label: 'Low complexity training before 1 Jan 2023', req: { with: 0, without: 0 }, zero: true,
        source: 'Sch 3 item (c): training and final practical assessment under the Low complexity duties exemption completed before 1 January 2023.' } ] },
    { id: 'cox2', name: 'Coxswain Grade 2 NC', group: 'Deck', cls: 'dual', nu: 0, pathways: [
      { id: 'std', label: 'Standard', req: { with: 10, without: 50 }, any: true, comm: 'never', rec: true,
        source: 'Sch 3: 10 days (task book) or 50 days, on a commercial or recreational vessel.' } ] },
    { id: 'cox1', name: 'Coxswain Grade 1 NC', group: 'Deck', cls: 'dual', nu: 0, pathways: [
      { id: 'std', label: 'Standard', req: { with: 30, without: 150 }, count: DECK_CAP, pending: ['GPH'], minLength: 5, comm: 'with', rec: true,
        source: 'Sch 3: 30 days (task book) on a commercial vessel ≥5 m, or 150 days on a commercial or recreational vessel ≥5 m, in a deck capacity or a deck and engineering capacity.' } ] },
    { id: 'inland', name: 'Master (Inland Waters) NC', group: 'Deck', cls: 'deck', nu: 0.15, pathways: [
      { id: 'std', label: 'Standard', req: { with: 60, without: 120 }, count: DECK_CAP, pendingWith: ['DE'], pending: ['GPH'], minLength: 7.5, comm: 'with', rec: true,
        source: 'Sch 3: 60 days (task book) on a commercial vessel ≥7.5 m in a deck capacity, or 120 days on a commercial or recreational vessel ≥7.5 m in a deck capacity or deck and engineering capacity.' } ] },
    { id: 'master24', name: 'Master <24m NC', group: 'Deck', cls: 'deck', nu: 0.15, pathways: [
      { id: 'std', label: 'Standard', req: { with: 120, without: 360 }, count: DECK_CAP, pendingWith: ['DE'], pending: ['GPH'], minLength: 7.5, comm: 'with', rec: true, nonCommMax: 0.5,
        source: 'Sch 3: 120 days (task book) on a commercial vessel ≥7.5 m in a deck capacity, or 360 days on a vessel ≥7.5 m (at least half on a commercial vessel) in a deck capacity or deck and engineering capacity.' } ] },
    { id: 'master45', name: 'Master <45m NC', group: 'Deck', cls: 'deck', nu: 0.15, pathways: [
      { id: 'std', label: 'Holding Master <24m or Mate <80m', req: { with: 180, without: 360 }, count: ['D', 'DE', 'INW'], pending: ['GPH'], minLength: 12, comm: 'always',
        prereq: ['master24', 'mate80'], prereqLabel: 'Master <24m NC or Mate <80m NC',
        sub: { label: 'In Charge of a Navigational Watch (INW)', phrase: 'In Charge of a Navigational Watch (INW)', req: { with: 120, without: 240 }, duties: ['INW'], navOnly: true },
        source: 'Sch 3: 180 days (task book) or 360 days on a commercial vessel ≥12 m while holding Master <24 m NC or Mate <80 m NC, including 120 / 240 days as person in charge of a navigational watch.' } ] },
    { id: 'master100', name: 'Master <100m NC', group: 'Deck', cls: 'deck', nu: 0.15, pathways: [
      { id: 'm45', label: 'Holding Master <45m', req: { with: 180, without: 360 }, count: ['D', 'DE', 'INW'], pending: ['GPH'], minLength: 24, comm: 'always',
        prereq: ['master45', 'master35'], prereqLabel: 'Master <45m NC (or the old Master <35m NC)',
        sub: { label: 'Officer of the Watch (INW)', phrase: 'as Officer of the Watch (INW)', req: { with: 120, without: 120 }, duties: ['INW'], navOnly: true },
        source: 'Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel ≥24 m while holding Master <45 m NC, including 120 days as officer of the watch on a commercial vessel ≥24 m.' },
      { id: 'mate', label: 'Holding Mate <80m or a non-command certificate', req: { with: 360, without: 720 }, count: ['INW'], navOnly: true, minLength: 24, comm: 'always',
        prereq: ['mate80', 'noncommand'], prereqLabel: 'Mate <80m NC or a non-command seafarer certificate',
        source: 'Sch 3 (b): 360 days (task book) or 720 days as officer of the watch on a commercial vessel ≥24 m while holding Mate <80 m NC or a non-command seafarer certificate.' } ] },
    { id: 'sailcoastal', name: 'Sailing Master Coastal NC', group: 'Deck', cls: 'dual', nu: 0, pathways: [
      { id: 'qual', label: 'Qualification only', req: { with: 0, without: 0 }, zero: true,
        source: 'Sch 3: commercially endorsed RYA Yachtmaster Coastal, SROCP or higher, and one of the listed engine or powerboat qualifications. No sea service requirement.' } ] },
    { id: 'sailoffshore', name: 'Sailing Master Offshore NC', group: 'Deck', cls: 'dual', nu: 0, pathways: [
      { id: 'qual', label: 'Qualification only', req: { with: 0, without: 0 }, zero: true,
        source: 'Sch 3: commercially endorsed RYA Yachtmaster Offshore or Yachtmaster Ocean, LROCP or higher, and one of the listed engine or powerboat qualifications. No sea service requirement.' } ] },
    { id: 'med3', name: 'Marine Engine Driver Grade 3 NC', group: 'Engineering', cls: 'eng', nu: 0.33, pathways: [
      { id: 'std', label: 'Standard', req: { with: 20, without: 60 }, count: ['GPH', 'C', 'AE/ED', 'AEIC'], minPower: 75, comm: 'always',
        sub: { label: 'On vessels with inboard diesel engines', phrase: 'on vessels with inboard diesel engines', req: { with: 10, without: 30 }, duties: ['GPH', 'C', 'AE/ED', 'AEIC'], inboardDiesel: true },
        source: 'Sch 3: 20 days (task book) or 60 days on a commercial vessel ≥75 kW, including 10 / 30 days on a vessel with an inboard diesel engine, as a general purpose hand, Coxswain Grade 1 or 2, or assistant to a marine engine driver, chief engineer or second engineer.' } ] },
    { id: 'med2', name: 'Marine Engine Driver Grade 2 NC', group: 'Engineering', cls: 'eng', nu: 0.33, pathways: [
      { id: 'std', label: 'Standard', req: { with: 180, without: 360 }, count: ['GPH', 'E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 150, inboardDiesel: true, comm: 'always',
        source: 'Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel with inboard diesel propulsion ≥150 kW, as a general purpose hand, engineer, marine engine driver, or assistant to a marine engine driver, chief engineer or second engineer.' },
      { id: 'workshop', label: 'Holding a workshop skills equivalent', req: { with: 90, without: 180 }, count: ['GPH', 'E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 150, inboardDiesel: true, comm: 'always',
        prereq: ['workshop'], prereqLabel: 'a workshop skills equivalent qualification',
        source: 'Sch 3 (b): 90 days (task book) or 180 days on a commercial vessel with inboard diesel propulsion ≥150 kW while holding a workshop skills equivalent qualification.' } ] },
    { id: 'med1', name: 'Marine Engine Driver Grade 1 NC', group: 'Engineering', cls: 'eng', nu: 0.33, pathways: [
      { id: 'med2', label: 'Holding MED 2', req: { with: 120, without: 240 }, count: ['E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 375, inboardDiesel: true, comm: 'always',
        prereq: ['med2'], prereqLabel: 'Marine Engine Driver Grade 2 NC',
        source: 'Sch 3 (a): 120 days (task book) or 240 days on a commercial vessel with inboard diesel engines ≥375 kW while holding MED 2 NC, as an engineer, marine engine driver, chief or second engineer, or assisting one.' },
      { id: 'workshop', label: 'Holding a workshop skills equivalent', req: { with: 90, without: 180 }, count: ['E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 375, inboardDiesel: true, comm: 'always',
        prereq: ['workshop'], prereqLabel: 'a workshop skills equivalent qualification',
        source: 'Sch 3 (b): 90 days (task book) or 180 days on a commercial vessel with inboard diesel propulsion ≥375 kW while holding a workshop skills equivalent qualification.' } ] },
    { id: 'eng3', name: 'Engineer Class 3 NC', group: 'Engineering', cls: 'eng', nu: 0.33, pathways: [
      { id: 'med1', label: 'Holding MED 1', req: { with: 180, without: 360 }, count: ['E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 400, inboardDiesel: true, comm: 'always',
        prereq: ['med1'], prereqLabel: 'Marine Engine Driver Grade 1 NC',
        source: 'Sch 3 (a): 180 days (task book) or 360 days on a commercial vessel with inboard diesel engines ≥400 kW while holding MED 1 NC.' },
      { id: 'workshop', label: 'Holding a workshop skills equivalent', req: { with: 120, without: 240 }, count: ['E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 400, inboardDiesel: true, comm: 'always',
        prereq: ['workshop'], prereqLabel: 'a workshop skills equivalent qualification',
        source: 'Sch 3 (b): 120 days (task book) or 240 days on a commercial vessel with inboard diesel engines ≥400 kW while holding a workshop skills equivalent qualification.' },
      { id: 'ew', label: 'Holding Engineer Watchkeeper (no task book)', req: { with: null, without: 90 }, count: ['E/ED', 'EW', 'EIC', 'AE/ED', 'AEIC'], minPower: 400, inboardDiesel: true, comm: 'always',
        prereq: ['ew'], prereqLabel: 'an Engineer Watchkeeper seafarer certificate (Navigation Act)',
        source: 'Sch 3, without task book (c): 90 days on a commercial vessel with inboard diesel engines ≥400 kW while holding an Engineer Watchkeeper seafarer certificate issued under the Navigation Act.' } ] }
  ];

  // ---- Helpers ----
  function num(v) { if (v === '' || v == null) return null; var n = Number(v); return isFinite(n) ? n : NaN; }
  function dayMs(iso) { return new Date(iso + 'T00:00:00').getTime(); }
  function ticketById(id) { for (var i = 0; i < TICKETS.length; i++) if (TICKETS[i].id === id) return TICKETS[i]; return null; }
  function pathwayOf(t, pid) { if (!t) return null; for (var i = 0; i < t.pathways.length; i++) if (t.pathways[i].id === pid) return t.pathways[i]; return t.pathways[0]; }
  function required(p, mode) { var r = p.req[mode]; return r == null ? null : r; }
  function modeOf(code) { for (var i = 0; i < MODES.length; i++) if (MODES[i].code === code) return MODES[i]; return null; }
  function dutyOf(code) { for (var i = 0; i < DUTIES.length; i++) if (DUTIES[i].code === code) return DUTIES[i]; return null; }

  // Days in an entry: whole days plus accumulated short periods (Sch 4, 4.2(2)-(4): 8 hours = 1 day, at most 8 hours per calendar day).
  function entryDays(e) {
    var d = num(e.days); if (d === null) d = 0;
    if (isNaN(d) || d < 0) return NaN;
    var h = 0, log = e.hourLog;
    if (log && typeof log === 'object') for (var k in log) { var v = Number(log[k]); if (isFinite(v) && v > 0) h += Math.min(8, v); }
    return d + h / 8;
  }
  function ageOn(dob, iso) { var b = new Date(dob + 'T00:00:00'), x = new Date(iso + 'T00:00:00'); var a = x.getFullYear() - b.getFullYear(); var m = x.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && x.getDate() < b.getDate())) a--; return a; }
  function heldOn(quals, ids, iso) {
    // returns 'yes' (held on that date), 'no' (held later or never), 'unknown' (held, no date),
    // or 'assumed' (held, no date, and the user chose "Not sure" so days count as an estimate)
    var best = 'no';
    for (var i = 0; i < ids.length; i++) {
      var q = quals && quals[ids[i]]; if (!q || !q.held) continue;
      if (!q.date) { if (q.assume) best = 'assumed'; else if (best === 'no') best = 'unknown'; continue; }
      if (iso && dayMs(q.date) <= dayMs(iso)) return 'yes';
    }
    return best;
  }

  // Classify one entry for one ticket pathway. Returns { q, p, x, why, nu, nonComm, sub, subP }.
  function classify(e, t, p, mode, ctx) {
    var r = { q: 0, p: 0, x: 0, why: [], nu: false, nonComm: false, sub: false, subP: false };
    var d = entryDays(e);
    if (isNaN(d)) { r.why.push('invalid days'); return r; }
    if (!d) return r;
    function out(kind, why) { r[kind] = d; r.why.push(why); return r; }
    // duty
    var code = e.category, pend = (p.pending || []).concat(mode === 'with' ? (p.pendingWith || []) : []);
    if (!p.any) {
      if (pend.indexOf(code) !== -1) return out('p', 'duty needs AMSA confirmation (' + code + ')');
      if ((p.count || []).indexOf(code) === -1) return out('x', 'duty does not count (' + code + ')');
    }
    // age (Sch 4, 4.2(5))
    if (ctx.dob && e.start) {
      var a1 = ageOn(ctx.dob, e.start), a2 = ageOn(ctx.dob, e.end || e.start), minAge = YOUTH_OK.indexOf(t.id) !== -1 ? 14 : 16;
      if (a2 < minAge) return out('x', 'too young at the time (under ' + minAge + ')');
      if (a1 < minAge) return out('p', 'turned ' + minAge + ' during this entry');
    }
    // commercial status
    var op = e.operationType || '';
    var commReq = p.comm === 'always' || (p.comm === 'with' && mode === 'with');
    var recOk = !commReq && p.rec !== false;
    if (!op) { if (commReq || p.nonCommMax) return out('p', 'commercial status missing'); }
    else if (op === 'M' || op === 'O') return out('p', 'needs AMSA recognition (Sch 4, 4.3)');
    else if (op === 'R') { if (!recOk) return out('x', 'recreational service does not count here'); r.nonComm = true; }
    // vessel length
    if (p.minLength) {
      var L = num(e.vesselLength);
      if (L === null) return out('p', 'vessel length missing');
      if (isNaN(L) || L <= 0 || L > 400) return out('p', 'vessel length invalid');
      if (L < p.minLength) return out('x', 'vessel under ' + p.minLength + ' m');
    }
    // propulsion power
    if (p.minPower) {
      var P = num(e.vesselPower);
      if (P === null) return out('p', 'propulsion power missing');
      if (isNaN(P) || P <= 0 || P > 200000) return out('p', 'propulsion power invalid');
      if (P < p.minPower) return out('x', 'under ' + p.minPower + ' kW');
    }
    // inboard diesel (whole pathway)
    if (p.inboardDiesel) {
      if (!e.propulsion) return out('p', 'propulsion type missing');
      if (e.propulsion !== 'I') return out('x', 'not inboard');
      if (!e.fuel) return out('p', 'fuel type missing (needs diesel)');
      if (e.fuel !== 'D') return out('x', 'not diesel');
    }
    // mode of operation (Sch 4, 4.2(6)-(7))
    var m = modeOf(e.modeOfOperation);
    if (!m) return out('p', 'mode of operation missing');
    if (!m.operational) {
      if (!t.nu) return out('x', 'not underway does not count for this ticket');
      if (t.cls === 'deck' && m.nu === 'eng') return out('p', 'engine work alongside for a deck ticket');
      if (t.cls === 'eng' && m.nu === 'deck') return out('p', 'deck work alongside for an engineering ticket');
      if (p.navOnly) return out('x', 'watch must be underway');
      r.nu = true;
    } else if (p.navOnly && !m.nav) return out('x', 'watch must be underway');
    // prerequisite held during service
    if (p.prereq) {
      if (!e.start) return out('p', 'no dates to check ' + p.prereqLabel + ' was held');
      var h1 = heldOn(ctx.quals, p.prereq, e.start), h2 = heldOn(ctx.quals, p.prereq, e.end || e.start);
      if (h1 === 'unknown' || h2 === 'unknown') return out('p', 'add the date you got ' + p.prereqLabel);
      if (h1 === 'assumed' || h2 === 'assumed') r.assumed = true;
      if (h2 === 'no') return out('x', 'before you held ' + p.prereqLabel);
      if (h1 === 'no') return out('p', 'entry spans the date you got ' + p.prereqLabel);
    }
    // sub-minimum eligibility
    if (p.sub) {
      var s = p.sub, ok = s.duties.indexOf(code) !== -1;
      if (ok && s.navOnly && !(m.operational && m.nav)) ok = false;
      if (ok && s.inboardDiesel) {
        if (!e.propulsion || (e.propulsion === 'I' && !e.fuel)) { ok = false; r.subP = true; }
        else if (e.propulsion !== 'I' || e.fuel !== 'D') ok = false;
      }
      r.sub = ok;
    }
    r.q = d;
    return r;
  }

  // Dual-role credit (Sch 4, 4.2(8)-(9)). Returns 'ok' | 'pending' and a reason.
  function dualAllowed(e, ctx) {
    var P = num(e.vesselPower);
    if (P === null || isNaN(P)) return ['pending', 'dual role: propulsion power missing'];
    if (P > 750) return ['pending', 'dual role on a vessel over 750 kW'];
    var iso = e.start || null;
    function holdsAny(ids) { var r = heldOn(ctx.quals, ids, iso); return r === 'yes' || (!iso && r !== 'no'); }
    if (holdsAny(DUAL_CERTS)) return ['ok', ''];
    if (holdsAny(DECK_CERTS) && holdsAny(ENG_CERTS)) return ['ok', ''];
    return ['pending', 'dual role: needs a dual certificate, or a deck and an engineering certificate, held at the time'];
  }

  // Allocate qualifying days under the not-underway and non-commercial caps at the same time.
  function allocate(rows, nuCap, ncCap) {
    var cu = 0, cn = 0, ru = 0, rn = 0;
    rows.forEach(function (x) { if (!x.days) return; if (x.nu && x.nonComm) rn += x.days; else if (x.nu) cn += x.days; else if (x.nonComm) ru += x.days; else cu += x.days; });
    var takeCn = Math.min(cn, nuCap), takeRu = Math.min(ru, ncCap);
    var takeRn = Math.max(0, Math.min(rn, nuCap - takeCn, ncCap - takeRu));
    var total = cu + takeCn + takeRu + takeRn;
    return { total: total, dropped: cu + cn + ru + rn - total };
  }

  // The central evaluator.
  //   entries: array; ticketId; opts: { mode: 'with'|'without', pathway, quals: {id: {held, date}}, dob, verifiedOnly }
  function evaluate(entries, ticketId, opts) {
    opts = opts || {};
    var t = ticketById(ticketId); if (!t) return null;
    var p = pathwayOf(t, opts.pathway);
    var mode = opts.mode === 'with' ? 'with' : 'without';
    if (p.req[mode] == null) mode = mode === 'with' ? 'without' : 'with';
    var req = required(p, mode), subReq = p.sub ? p.sub.req[mode] : 0;
    var res = { ticket: t.id, pathway: p.id, mode: mode, required: req, subRequired: subReq, zero: !!p.zero,
      qualifying: 0, pending: 0, excluded: 0, assumed: 0, sub: { qualifying: 0, pending: 0 }, reasons: {}, entries: {}, met: false, needed: 0, effective: 0 };
    if (p.zero) { res.met = true; return res; }
    var ctx = { quals: opts.quals || {}, dob: opts.dob || '' };
    var list = (entries || []).filter(function (e) { return e && (!opts.verifiedOnly || e.supSig); });
    var byId = {}; list.forEach(function (e) { byId[e.id] = e; });
    var rows = [];
    list.forEach(function (e) {
      var c = classify(e, t, p, mode, ctx);
      res.entries[e.id] = c; rows.push({ e: e, c: c });
    });
    // dual-role links: same days worked in two duties at once. Never credit the same day twice within a ticket,
    // and only credit across capacities when Sch 4, 4.2(8)-(9) allows it.
    var seen = {};
    rows.forEach(function (row) {
      var e = row.e, c = row.c, links = e.links || [];
      links.forEach(function (lk) {
        var k = Number(lk.days) || 0; if (k <= 0) return;
        var other = byId[lk.to], key = [e.id, lk.to].sort().join('|');
        if (other && res.entries[other.id] && res.entries[other.id].q > 0 && c.q > 0) {
          // both duties count for this ticket: count the shared days once
          if (seen[key]) return; seen[key] = 1;
          var o = res.entries[other.id], cut = Math.min(k, o.q);
          o.q -= cut; o.why.push('shared days counted once'); return;
        }
        if (c.q <= 0) return;
        var dec = dualAllowed(e, ctx);
        if (dec[0] !== 'ok') { var mv = Math.min(k, c.q); c.q -= mv; c.p += mv; c.why.push(dec[1]); }
      });
    });
    // reasons and totals before caps
    var nuCap = (t.nu || 0) * req, ncCap = p.nonCommMax ? p.nonCommMax * req : Infinity;
    if (mode === 'with' && p.nonCommMax) ncCap = Infinity;
    var all = [], subRows = [];
    rows.forEach(function (row) {
      var c = row.c;
      res.pending += c.p; res.excluded += c.x;
      if (c.p || c.x) c.why.forEach(function (w) { res.reasons[w] = (res.reasons[w] || 0) + (c.p || c.x); });
      if (c.q > 0 && c.assumed) res.assumed += c.q;
      if (c.q > 0) { all.push({ days: c.q, nu: c.nu, nonComm: c.nonComm }); if (c.sub) subRows.push({ days: c.q, nu: c.nu, nonComm: c.nonComm }); }
      if (c.subP && c.q > 0) res.sub.pending += c.q;
    });
    var A = allocate(all, nuCap, ncCap);
    res.qualifying = A.total;
    res.assumed = Math.min(res.assumed, res.qualifying);   // days counted only because the prerequisite date is 'not sure'
    if (A.dropped > 0) { res.excluded += A.dropped; res.reasons['over the not-underway or non-commercial limit'] = (res.reasons['over the not-underway or non-commercial limit'] || 0) + A.dropped; }
    if (p.sub) res.sub.qualifying = allocate(subRows, nuCap, ncCap).total;
    var short = Math.max(0, req - res.qualifying), subShort = p.sub ? Math.max(0, subReq - res.sub.qualifying) : 0;
    res.needed = Math.max(short, subShort);
    res.subShort = subShort;
    res.effective = Math.max(0, req - res.needed);
    res.met = res.needed <= 1e-9;
    return res;
  }

  // Headline total of all logged days. A day worked in two duties at once (linked entries) is counted once.
  // When counting signed days only, a shared day is removed only if both linked entries are signed.
  function totalDays(entries, onlySigned) {
    var list = (entries || []).filter(function (e) { return e && (!onlySigned || e.supSig); });
    var byId = {}, sum = 0, seen = {};
    list.forEach(function (e) { byId[e.id] = e; var d = entryDays(e); if (isFinite(d) && d > 0) sum += d; });
    list.forEach(function (e) {
      (e.links || []).forEach(function (lk) {
        var o = byId[lk.to]; if (!o) return;
        var key = [e.id, lk.to].sort().join('|'); if (seen[key]) return; seen[key] = 1;
        var k = Math.min(Number(lk.days) || 0, entryDays(e) || 0, entryDays(o) || 0); if (k > 0) sum -= k;
      });
    });
    return Math.max(0, sum);
  }

  // Readable days: 1.125 -> "1 day 1 h"
  function fmtDays(n) {
    if (!isFinite(n)) return '0';
    var whole = Math.floor(n + 1e-9), h = Math.round((n - whole) * 8 * 10) / 10;
    if (h >= 8) { whole += 1; h = 0; }
    return h ? whole + (whole === 1 ? ' day ' : ' days ') + h + ' h' : String(whole);
  }

  var api = { RULESET: RULESET, DUTIES: DUTIES, MODES: MODES, OPS: OPS, PROPULSION: PROPULSION, FUELS: FUELS, EXTRA_QUALS: EXTRA_QUALS,
    TICKETS: TICKETS, DECK_CERTS: DECK_CERTS, ENG_CERTS: ENG_CERTS, DUAL_CERTS: DUAL_CERTS,
    ticketById: ticketById, pathwayOf: pathwayOf, evaluate: evaluate, totalDays: totalDays, entryDays: entryDays, fmtDays: fmtDays,
    classify: classify, allocate: allocate, dutyOf: dutyOf, modeOf: modeOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.AskelRules = api;
})(this);

```
