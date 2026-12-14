# Askel ruleset export

Generated automatically from the app's code (`app/index.html`) on 2026-12-14, so it shows exactly what the app does. Nothing here is hand-copied.

Sources the rules were built from: Marine Order 505 (Certificates of competency — national law) 2022, compilation in force from 1 June 2025 (legislation.gov.au F2022L00423), Schedules 3 and 4; AMSA certificate pages and information sheets; AMSA Form 771.

## 1. How the app counts a day

For each ticket, an entry's days count only if ALL of these hold (see the code in section 5):

1. **Duty:** the entry's duty category is in the ticket's counting list (a ticket with no list counts any duty).
2. **Signed only (some views):** where the app shows "signed" totals, only entries with a supervisor signature count.
3. **Length:** if the ticket has a minimum length and the entry's vessel length is filled in and below it, the entry does not count. **A blank length still counts** but is flagged "unverified".
4. **Power:** same rule for minimum propulsion power (kW). Blank power counts, flagged unverified.
5. **Inboard:** if the ticket needs inboard engines and the entry's propulsion is set to something else, it does not count. Blank counts.
6. **Commercial:** if the ticket's rule is 'always' (or 'with' and the user chose "with task book"), entries marked Recreational or Military do not count. Blank counts.
7. **Not underway:** days marked Not underway (NUD or NUE) count up to **15% of the required days for a deck certificate** (Master Inland, <24m, <45m, <100m) and **33% for an engineering certificate** (MED 3/2/1, Engineer Class 3); the excess is dropped. For GPH and Coxswain 1/2/3 ("dual certificates" in MO 505) not-underway days count for **nothing** (MO 505 Sch 4, 4.2(6)-(7)). Being at anchor with someone on anchor watch is meant to be logged as underway.
8. **Minimums ("of which" days):** for tickets with a sub-requirement, the total cannot reach the requirement until the sub-requirement is met; the days still needed are the larger of the two shortfalls. For MED 3 the minimum is days on vessels with inboard engines, and entries with blank propulsion do NOT count toward that minimum.
8b. **Non-commercial cap:** Master <24m without a task book: recreational or military days count up to half of the 360.
9. **Days are taken as entered.** The app does not record hours. Its hint tells users a day is 8 hours of work in a 24-hour period and longer days still count as one (MO 505 Sch 4, 4.2(2)-(4)). Shorter periods adding up across days is not supported.
10. **Dual-ticket days:** a day worked in two duties at once is added to both duties' entries. Each ticket counts its own duty's days. The headline "total days" counts a dual day once (stored as a per-entry count of dual days; overlap = sum/2).
11. **Held tickets and "covered by":** tickets the user holds, and lower tickets covered by a held ticket (table in section 3), are hidden from "working towards". This does not change any day counts.
12. **Not checked by the app:** that the service was done *while holding* the prerequisite certificate (e.g. Master <24m for Master <45m); time limits on how old service can be; hours worked; whether a "deck work" day was really related to navigation.

## 2. Duty categories (AMSA Form 771 codes)

| Code | Name | Group |
|---|---|---|
| AEIC | Assistant to engineer in charge | Engineering |
| AE/ED | Assistant to engineer or engine driver | Engineering |
| E/ED | Engineer or engine driver | Engineering |
| EW | Engineer watchkeeper | Engineering |
| EIC | Engineer in charge | Engineering |
| D | Deck work | Deck |
| DE | Deck and engineering | Deck & Engineering |
| GPH | General purpose hand | Deck |
| INW | In charge of navigation watch / officer of watch | Deck |
| C | Coxswain grade 1 or 2 or 3 | Deck |

Mode of operation: VU = Underway; NUD = Not underway – deck or refit work; NUE = Not underway – engine or refit work.

## 3. Tickets

### General Purpose Hand (GPH) NC (`gph`) — group: General

- **Days required:** 5 with an AMSA task book, 5 without.
- **Duties that count:** any duty
- **Vessel rules:** no minimum length; no minimum power; any propulsion
- **Commercial vessels:** always required
- **Not-underway days:** do not count
- **Other requirements shown:** course: Certificate I in Maritime Operations (General Purpose Hand NC) from a registered training organisation. The final assessment is optional for this ticket. | eyesight: Tested as part of your 1850 medical, including colour vision. If you are colour-deficient you are restricted from performing lookout duties at night unless under direct supervision.
- **Note shown in app:** 5 days of sea service on commercial vessels of any size. No task book reduction applies. Days when the vessel was not underway (alongside or not at anchor with an anchor watch) do not count for this ticket.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > General Purpose Hand NC Eligibility requirement General Purpose Hand course at certificate 1 level Sea service requirement At least 5 days qualifying sea service on a commercial vessel

### Coxswain Grade 3 NC (`cox3`) — group: Deck

- **Days required:** 1 with an AMSA task book, 1 without.
- **Duties that count:** any duty
- **Vessel rules:** no minimum length; no minimum power; any propulsion
- **Commercial vessels:** always required
- **Not-underway days:** do not count
- **Other requirements shown:** course: Either an approved training course (such as the units MARI003, MARK007 and MARN008, an Australian Sailing Powerboat Handling course, an RYA Level 2 Powerboat course or an IYT Small Powerboat & RIB Master certificate), or a state or territory recreational boat licence. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** If you use a state or territory recreational boat licence, you need 1 day on a commercial vessel plus on-water tasks signed off on AMSA form 1882. If you complete an approved training course instead, there is no sea service day requirement.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Coxswain Grade 3 NC Eligibility requirements Any one of the following: (a) Australian Sailing Powerboat Handling course; (b) RYA level 2 Powerboat course; (c) completion before 1 January 2023 of training and final practical assessment in accordance with Marine Safety (Low complexity duties) Exemption 2020 for the performance of low complexity duties; (d) each of the following: a licence, issued by a State or Territory, to operate a recreational vessel; at least 1 day qualifying sea service on a commercial vessel; a declaration on the approved form; (e) each of the following courses from the MAR Maritime Training Package, or a course developed as part of the MAR Maritime Training Package to cover the same skills: MARI003 Comply with regulations to ensure safe operation of a vessel up to 12 metres; MARK007 Handle a vessel up to 12 metres; MARN008 Apply seamanship skills aboard a vessel up to 12 metres.

### Coxswain Grade 2 NC (`cox2`) — group: Deck

- **Days required:** 10 with an AMSA task book, 50 without.
- **Duties that count:** any duty
- **Vessel rules:** no minimum length; no minimum power; any propulsion
- **Commercial vessels:** not required
- **Not-underway days:** do not count
- **Holding this hides (covers):** cox3
- **Other requirements shown:** course: Certificate I in Maritime Operations (Coxswain Grade 2 NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** Sea service on commercial or recreational vessels. AMSA does not limit this ticket to particular duties or vessel sizes. Days when the vessel was not underway do not count for this ticket.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Coxswain Grade 2 NC Eligibility requirements 1. Coxswain Grade 2 course at certificate 1 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 10 days qualifying sea service on a commercial or recreational vessel Without AMSA approved task book : At least 50 days qualifying sea service on a commercial or recreational vessel

### Coxswain Grade 1 NC (`cox1`) — group: Deck

- **Days required:** 30 with an AMSA task book, 150 without.
- **Duties that count:** D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2 or 3)
- **Vessel rules:** length ≥ 5m; no minimum power; any propulsion
- **Commercial vessels:** required only on the with-task-book pathway
- **Not-underway days:** do not count
- **Holding this hides (covers):** cox2, cox3, gph
- **Other requirements shown:** course: Certificate II in Maritime Operations (Coxswain Grade 1 NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | radio: Marine radio Short Range Operator Certificate of Proficiency (SROCP) or higher, issued through the Office of Maritime Communications. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** Working in a deck capacity (tasks related to navigating the vessel), or in a deck and engineering capacity, on vessels at least 5m long. With a task book the days must be on commercial vessels; without one they can be commercial or recreational. Days when the vessel was not underway do not count for this ticket.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Coxswain Grade 1 NC Eligibility requirements 1. Coxswain Grade 1 course at certificate 2 level 2. Short Range Operator Certificate of Proficiency issued by ACMA (or higher qualification) 3. Final assessment Sea service requirement With AMSA approved task book : At least 30 days qualifying sea service on a commercial vessel ≥5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity Without AMSA approved task book : At least 150 days qualifying sea service on a commercial or recreational vessel ≥5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master (Inland Waters) NC (`inland`) — group: Deck

- **Days required:** 60 with an AMSA task book, 120 without.
- **Duties that count:** D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2 or 3)
- **Vessel rules:** length ≥ 7.5m; no minimum power; any propulsion
- **Commercial vessels:** required only on the with-task-book pathway
- **Not-underway days:** up to 15% of required days
- **Holding this hides (covers):** gph
- **Other requirements shown:** course: Certificate III in Maritime Operations (Master Inland Waters NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** Deck, or deck and engineering duties, on vessels at least 7.5m long. With a task book the 60 days must be on commercial vessels. Without one the 120 days can be commercial or recreational.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Master (Inland waters) NC Eligibility requirements 1. Master (Inland waters) NC course at certificate 3 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 60 days qualifying sea service on a commercial vessel ≥7.5 m long working in a deck capacity Without AMSA approved task book : At least 120 days qualifying sea service on a commercial or recreational vessel ≥7.5 m long, working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master <24m NC (`master24`) — group: Deck

- **Days required:** 120 with an AMSA task book, 360 without.
- **Duties that count:** D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch), C (Coxswain grade 1 or 2 or 3)
- **Vessel rules:** length ≥ 7.5m; no minimum power; any propulsion
- **Commercial vessels:** required only on the with-task-book pathway
- **Not-underway days:** up to 15% of required days
- **Non-commercial days (without task book):** count up to 50% of the required days
- **Holding this hides (covers):** inland, cox1, cox2, cox3, gph
- **Other requirements shown:** course: Certificate III in Maritime Operations (Master <24m NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | radio: Marine radio Long Range Operator Certificate of Proficiency (LROCP) or higher, issued through the Office of Maritime Communications. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** Deck, or deck and engineering duties, on vessels at least 7.5m long. Without a task book at least half must be on commercial vessels.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Master <24 m NC Eligibility requirements 1. Masters <24 m course at certificate 3 level 2. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 3. Final assessment Sea service requirement With AMSA approved task book : At least 120 days qualifying sea service on a commercial vessel ≥7.5 m long working in a deck capacity Without AMSA approved task book : At least 360 days qualifying sea service on a vessel ≥7.5 m long (of which at least half must be on a commercial vessel), working in a deck capacity or working both in a deck capacity and an engineering capacity

### Master <45m NC (`master45`) — group: Deck

- **Days required:** 180 with an AMSA task book, 360 without.
- **Duties that count:** D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch)
- **Of which (minimum):** 120 with task book / 240 without, as "In charge of navigational watch" — duties: INW (In charge of navigation watch / officer of watch)
- **Vessel rules:** length ≥ 12m; no minimum power; any propulsion
- **Commercial vessels:** always required
- **Not-underway days:** up to 15% of required days
- **Holding this hides (covers):** master24, inland, cox1, cox2, cox3, gph
- **Other requirements shown:** course: Certificate IV in Maritime Operations (Master up to 45 metres NC) from a registered training organisation. AMSA's Master <45m sheet words this as "Certificate IV – Master <35m NC"; it is the same course, so check your RTO's certificate title. | radio: Marine radio Long Range Operator Certificate of Proficiency (LROCP) or higher, issued through the Office of Maritime Communications. | oral: You must pass an AMSA oral examination before this certificate is issued. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** Qualifying sea service must be on commercial vessels at least 12m long, while holding Master <24m NC or Mate <80m NC. With an AMSA task book: 180 days, including at least 120 in charge of a navigational watch. Without: 360 days, including at least 240. Other relevant deck duties count toward the total but not toward the watch minimum. Log days as master in command as In charge of navigation watch; supervised navigation, assisting the master or navigation under training does not count as watch. Coxswain duties (vessels under 12m) and general purpose hand days are not counted. All sea service is assessed by AMSA under Marine Order 505, Schedules 3 and 4. To renew: 120 days in the 5 years before applying, or a final assessment, 60 days in the last 6 months, other approved industry experience, or a task book completed since issue.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Master <45 m NC Eligibility requirements 1. Master <24 m NC or Mate <80 m NC certificate of competency 2. Master <45 m course at certificate 4 level 3. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 4. Final assessment Sea service requirement With AMSA approved task book : At least 180 days qualifying sea service on a commercial vessel ≥12 m long while holding a Master <24 m NC certificate or a Mate <80 m NC certificate including 120 days as person in charge of a navigational watch Without AMSA approved task book : At least 360 days qualifying sea service on a commercial vessel ≥12 m long while holding a Master <24 m NC certificate or a Mate <80 m NC certificate including 240 days as person in charge of a navigational watch

### Master <100m NC (`master100`) — group: Deck

- **Days required:** 180 with an AMSA task book, 360 without.
- **Duties that count:** D (Deck work), DE (Deck and engineering), INW (In charge of navigation watch / officer of watch)
- **Of which (minimum):** 120 with task book / 120 without, as "Officer of the watch (24m or longer)" — duties: INW (In charge of navigation watch / officer of watch)
- **Vessel rules:** length ≥ 24m; no minimum power; any propulsion
- **Commercial vessels:** always required
- **Not-underway days:** up to 15% of required days
- **Holding this hides (covers):** master45, master24, inland, cox1, cox2, cox3, gph
- **Other requirements shown:** course: Diploma of Maritime Operations from a registered training organisation. | radio: Marine radio Long Range Operator Certificate of Proficiency (LROCP) or higher, issued through the Office of Maritime Communications. | oral: You must pass an AMSA oral examination before this certificate is issued. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** While holding Master <45m NC (or the old Master <35m NC): 180 days with an AMSA task book or 360 without, on commercial vessels at least 24m long, including at least 120 days as officer of the watch on those vessels. Other relevant deck duties count toward the total but not the watch minimum. While holding Mate <80m NC or a non-command seafarer certificate instead, all of it must be as officer of the watch: 360 days with a task book, 720 without. All sea service is assessed by AMSA under Marine Order 505, Schedules 3 and 4.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Master <100 m NC Eligibility requirements 1. Master <35 m NC, Master <45 m NC, or Mate <80 m NC certificate of competency 2. Master <100 m course at diploma level 3. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 4. Final assessment Sea service requirement With AMSA approved task book : Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel ≥24 m long while holding a Master <45 m NC certificate including 120 days as officer of the watch on a commercial vessel ≥24 m; (b) at least 360 days qualifying sea service as officer of the watch on a commercial vessel ≥24 m long while holding a Mate <80 m NC or a non command seafarer certificate. Without AMSA approved task book : Either of the following: (a) at least 360 days qualifying sea service on a commercial vessel ≥24 m long while holding a Master <45 m NC certificate including 120 days as officer of the watch on a commercial vessel ≥24 m; (b) at least 720 days qualifying sea service as officer of the watch on a commercial vessel ≥24 m long while holding a Mate <80 m NC or a non command seafarer certificate. Note The following seafarer certificates are non command: Watchkeeper Deck <500 GT Watchkeeper Deck <3000 GT (Yachts) Watchkeeper Deck Chief Mate <3000 GT (Yachts) Chief Mate <3000 GT Chief Mate

### Marine Engine Driver Grade 3 NC (`med3`) — group: Engineering

- **Days required:** 20 with an AMSA task book, 60 without.
- **Duties that count:** GPH (General purpose hand), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge), C (Coxswain grade 1 or 2 or 3)
- **Of which (minimum):** 10 with task book / 30 without, as "On vessels with inboard diesel engines" — duties: GPH (General purpose hand), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge), C (Coxswain grade 1 or 2 or 3)
- **Vessel rules:** no minimum length; propulsion ≥ 75kW; any propulsion
- **Commercial vessels:** always required
- **Not-underway days:** up to 33% of required days
- **Minimum is inboard-only:** entries must have propulsion set to Inboard
- **Other requirements shown:** course: Certificate II in Maritime Operations (Marine Engine Driver Grade 3 NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | eyesight: Tested as part of your 1850 medical, including colour vision. If you are colour-deficient, check what that means for your duties.
- **Note shown in app:** As a general purpose hand, Coxswain Grade 1 or 2, or assisting a marine engine driver, chief engineer or second engineer, on commercial vessels of at least 75kW. At least 10 days (with a task book) or 30 (without) must be on vessels with inboard diesel engines, shown separately. Log Coxswain Grade 3 days as general purpose hand only if that is the work you did.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Marine Engine Driver Grade 3 NC Eligibility requirements 1. Marine Engine Driver 3 course at certificate 2 level 2. Final assessment Sea service requirement With AMSA approved task book : At least 20 days qualifying sea service on a commercial vessel with propulsion power ≥75 kW that includes at least 10 days on a vessel with an inboard diesel engine. Without AMSA approved task book : At least 60 days qualifying sea service on a commercial vessel with propulsion power ≥75 kW that includes at least 30 days on a vessel with an inboard diesel engine. In each case the qualifying sea service must be completed while performing duties as a general purpose hand (whether certificated or not), Coxswain Grade 1 NC, Coxswain Grade 2 NC, assistant to a marine engine driver, chief engineer or second engineer.

### Marine Engine Driver Grade 2 NC (`med2`) — group: Engineering

- **Days required:** 180 with an AMSA task book, 360 without.
- **Duties that count:** GPH (General purpose hand), AE/ED (Assistant to engineer or engine driver), AEIC (Assistant to engineer in charge), E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge)
- **Vessel rules:** no minimum length; propulsion ≥ 150kW; inboard engines only
- **Commercial vessels:** always required
- **Not-underway days:** up to 33% of required days
- **Holding this hides (covers):** med3
- **Other requirements shown:** course: Certificate III in Maritime Operations (Marine Engine Driver Grade 2 NC) from a registered training organisation. | AMPA: AMSA Mandated Practical Assessment (AMPA) with a registered training organisation. Submit its cover page with your application. | eyesight: Tested as part of your 1850 medical, including colour vision. If you are colour-deficient, check what that means for your duties.
- **Note shown in app:** As a general purpose hand, an engineer or marine engine driver, or assisting a marine engine driver, chief engineer or second engineer, on commercial vessels with inboard diesel engines of at least 150kW. With a workshop skills equivalent qualification it is 90 / 180 days, and you include a copy of that qualification.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Marine Engine Driver Grade 2 NC Eligibility requirements 1. Marine Engine Driver 2 course at certificate 3 level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW; (b) at least 90 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW while holding a workshop skills equivalent qualification. Without AMSA approved task book : Either of the following: (a) at least 360 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW; (b) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥150 kW while holding a workshop skills equivalent qualification. In each case the qualifying sea service must be completed while performing duties as a general purpose hand (whether certificated or not), an engineer, a marine engine driver, an assistant to a marine engine driver, an assistant to a chief engineer or second engineer.

### Marine Engine Driver Grade 1 NC (`med1`) — group: Engineering

- **Days required:** 120 with an AMSA task book, 240 without.
- **Duties that count:** AEIC (Assistant to engineer in charge), AE/ED (Assistant to engineer or engine driver), E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge)
- **Vessel rules:** no minimum length; propulsion ≥ 375kW; inboard engines only
- **Commercial vessels:** always required
- **Not-underway days:** up to 33% of required days
- **Holding this hides (covers):** med2, med3
- **Other requirements shown:** course: Certificate IV in Maritime Operations (Marine Engine Driver Grade 1 NC) from a registered training organisation. | oral: You must pass an AMSA oral examination before this certificate is issued. | eyesight: Tested as part of your 1850 medical, including colour vision. If you are colour-deficient, check what that means for your duties.
- **Note shown in app:** As an engineer or assisting an engineer, on commercial vessels with inboard engines of at least 375kW, while holding Marine Engine Driver Grade 2 (120 / 240 days) or a workshop skill equivalent qualification (90 / 180 days). Include a copy of that certificate or qualification.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Marine Engine Driver Grade 1 NC Eligibility requirements 1. Marine Engine Driver 1 course at certificate 4 level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 120 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥375 kW, while holding a Marine Engine Driver Grade 2 NC certificate of competency; (b) at least 90 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥375 kW while holding a workshop skills equivalent qualification. Without AMSA approved task book : Either of the following: (a) at least 240 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥375 kW, while holding a Marine Engine Driver Grade 2 NC certificate of competency; (b) at least 180 days qualifying sea service on a commercial vessel with inboard diesel propulsion power ≥375 kW while holding a workshop skills equivalent qualification. In each case the qualifying sea service must be completed while: (a) performing duties as an engineer, marine engine driver, chief engineer or second engineer; or (b) assisting a marine engine driver, chief engineer or second engineer in the performance of tasks appropriate to the certificate.

### Engineer Class 3 NC (`eng3`) — group: Engineering

- **Days required:** 180 with an AMSA task book, 360 without.
- **Duties that count:** AEIC (Assistant to engineer in charge), AE/ED (Assistant to engineer or engine driver), E/ED (Engineer or engine driver), EW (Engineer watchkeeper), EIC (Engineer in charge)
- **Vessel rules:** no minimum length; propulsion ≥ 400kW; inboard engines only
- **Commercial vessels:** always required
- **Not-underway days:** up to 33% of required days
- **Holding this hides (covers):** med1, med2, med3
- **Other requirements shown:** course: Diploma of Marine Engineering from a registered training organisation. | oral: You must pass an AMSA oral examination before this certificate is issued. | eyesight: Tested as part of your 1850 medical, including colour vision. If you are colour-deficient, check what that means for your duties.
- **Note shown in app:** As an engineer or assisting an engineer, on commercial vessels with inboard engines of at least 400kW, while holding Marine Engine Driver Grade 1 (180 / 360 days). With a workshop skill equivalent qualification it is 120 / 240 days. Holders of an AMSA Engineer Watchkeeper certificate need 90 days.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Engineer Class 3 NC Eligibility requirements 1. Engineer Class 3 course at diploma level 2. Final assessment Sea service requirement With AMSA approved task book Either of the following: (a) at least 180 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a Marine Engine Driver Grade 1 NC qualification; (b) at least 120 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a workshop skills equivalent qualification; Without AMSA approved task book : Any one of the following: (a) at least 360 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a Marine Engine Driver Grade 1 NC qualification; (b) at least 240 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding a workshop skills equivalent qualification; (c) at least 90 days qualifying sea service on a commercial vessel with inboard diesel engines with propulsion power ≥400 kW, while holding an Engineer Watchkeeper seafarer certificate issued under the Navigation Act. In each case the qualifying sea service must be completed while: (a) performing duties as an engineer, marine engine driver, chief engineer or second engineer; or (b ) assisting a marine engine driver, chief engineer or second engineer in the performance of tasks appropriate to the certificate. Note The skills and knowledge relevant to the duties and functions of the above certificates are set out in the AMSA document MO 505 Certificates of Competency Skills and Knowledge — see the AMSA website at http://www.amsa.gov.au

### Sailing Master Coastal NC (`sailcoastal`) — group: Deck

- **Sea service:** none required (qualification only).
- **Holding this hides (covers):** gph
- **Other requirements shown:** course: A commercially endorsed RYA Yachtmaster Coastal, or an IYT Master of Yachts Coastal (Sail or Power and Sail). You also need one engine or powerboat qualification: Coxswain Grade 1 NC, Marine Engine Driver Grade 3 NC, MAR037 Operate inboard and outboard motors, RYA Diesel Engine plus an Australian Sailing Powerboat Handling or RYA Level 2 Powerboat course, or IYT Boat Engineer Grade 1 plus Small Powerboat & RIB Master. | radio: Marine radio Short Range Operator Certificate of Proficiency (SROCP) or higher, issued through the Office of Maritime Communications. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** AMSA asks for no sea service days for this certificate. You qualify with a commercially endorsed RYA Yachtmaster Coastal or an IYT Master of Yachts Coastal (Sail or Power and Sail), plus an engine or powerboat qualification. It covers sailing vessels under 24m and under 100kW in inshore waters, and also lets you act as chief mate or deck watchkeeper on sailing vessels under 45m inshore.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Sailing Master Coastal NC Eligibility requirement 1. Commercially endorsed RYA Yachtmaster Coastal certificate 2. Short Range Operator Certificate of Proficiency issued by ACMA (or higher qualification) 3. Any one of the following: (a) Coxswain Grade 1 NC certificate of competency; (b) Marine Engine Driver Grade 3 certificate of competency; (c) MAR Maritime Training Package MARC037 Operate inboard and outboard motors, or a course developed as part of the MAR Maritime Training Package to cover the same skills ; (d) RYA Diesel Engine course and the Australian Sailing Powerboat Handling course; (e) The RYA Diesel Engine course and the RYA level 2 Powerboat course

### Sailing Master Offshore NC (`sailoffshore`) — group: Deck

- **Sea service:** none required (qualification only).
- **Holding this hides (covers):** gph
- **Other requirements shown:** course: A commercially endorsed RYA Yachtmaster Offshore, a Yachtmaster Ocean, or an IYT Master of Yachts Limited (Sail or Power and Sail). You also need one engine or powerboat qualification: Coxswain Grade 1 NC, Marine Engine Driver Grade 3 NC, MAR037 Operate inboard and outboard motors, RYA Diesel Engine plus an Australian Sailing Powerboat Handling or RYA Level 2 Powerboat course, or IYT Boat Engineer Grade 1 plus Small Powerboat & RIB Master. | radio: Marine radio Long Range Operator Certificate of Proficiency (LROCP) or higher, issued through the Office of Maritime Communications. | eyesight: Tested as part of your 1850 medical. Distance vision 6/6 in the better eye and 6/9 in the other, near vision N8 for charts, and colour vision by the Ishihara plate test (a lantern test is the fallback). If you are colour-deficient you can still qualify but are limited to daylight hours. No coloured lenses during the test.
- **Note shown in app:** AMSA asks for no sea service days for this certificate. You qualify with a commercially endorsed RYA Yachtmaster Offshore, a Yachtmaster Ocean, or an IYT Master of Yachts Limited (Sail or Power and Sail), plus an engine or powerboat qualification. It covers sailing vessels under 24m and under 100kW within the EEZ (no more than 12 passengers beyond inshore waters), and also lets you act as chief mate or deck watchkeeper on sailing vessels under 45m in the EEZ.
- **Marine Order 505, Schedule 3 (verbatim, compilation in force 1 June 2025):**

  > Sailing Master Offshore NC Eligibility requirements 1. Commercially endorsed RYA Yachtmaster Offshore or Yachtmaster Ocean certificate 2. Long Range Operator Certificate of Proficiency (or higher) issued by ACMA 3. Any one of the following: (a) Coxswain Grade 1 NC certificate of competency; (b) Marine Engine Driver Grade 3 certificate of competency; (c) MAR Maritime Training Package MARC037 Operate inboard and outboard motors, or a course developed as part of the MAR Maritime Training Package to cover the same skills; (d) RYA Diesel Engine course and the Australian Sailing Powerboat Handling course; (e) The RYA Diesel Engine course and the RYA level 2 Powerboat course.

Medical text shown for all tickets: Certificate of medical fitness for near coastal seafarers (AMSA form 1850), or a current AMSA 303, completed by a doctor. Your first certificate needs it. Renewals for the lower tickets (GPH, Coxswain, Master Inland Waters, Master <24m, MED 2 and 3) accept a self-declaration, but Master <45m, Master <100m, MED 1 and Engineer Class 3 renewals need a new 1850.

First aid text: Provide first aid (HLTAID011) or equivalent, current when you apply. AMSA may ask for a new one if it expires within 90 days.

## 4a. Marine Order 505, Schedule 4 (verbatim)

> Schedule 4 Calculating qualifying sea service (subsection 10 (1)) 4.1 Terms for calculating qualifying sea service In clause 4.2: underway means when the vessel is not: (a) at anchor; or (b) made fast to the shore; or (c) aground. watchkeeping duties means the duties of a master, chief mate or deck watchkeeper in charge of a navigational watch. Note Other terms used in clause 4.2 are defined in section 4 including: deck capacity, deck certificate, dual certificate and engineering certificate. 4.2 Calculation of qualifying sea service (1) Qualifying sea service is measured in hours spent performing the tasks appropriate to the kind of certificate to which it applies. (2) For qualifying sea service, a day is 8 hours. (3) Hours of service less than 8 in a day may be added to hours of service less than 8 in any other day. Example 3 hours worked on Tuesday, 3 hours worked on Thursday and 3 hours worked on Saturday may be added together to make 1 day of qualifying sea service. The remaining hour may be used to add to further hours subsequently accumulated. (4) However, hours of service more than 8 in a calendar day do not count towards qualifying sea service. (5) Sea service performed by a person when the person is less than 16 years old may be counted as qualifying sea service: (a) only for a Coxswain Grade 1 or 2, or a Marine Engine Driver Grade 3 certificate; and (b) only if the person was at least 14 years old when the sea service was performed. (6) Qualifying sea service must be accrued on a vessel that is: (a) underway; or (b) at anchor with a person on anchor watch; or (c) being manoeuvred to free it from being aground. (7) However: (a) for a deck certificate — up to 15% of the required sea service may be accrued on a vessel that is not mentioned in subclause (6) while the applicant is performing duties in a deck capacity or undertaking refitting work; and (b) for an engineering certificate — up to 33% of the required sea service may be accrued on a vessel that is not mentioned in subclause (6) while the applicant is performing duties in an engineering capacity or undertaking refitting work. (8) A person who holds a dual certificate, and performs sea service in a dual role on a vessel with propulsion power ≤750 kW, may count that sea service as qualifying sea service for one or more of the following: (a) a dual certificate; (b) a deck certificate; (c) an engineering certificate. (9) A person who holds both a deck certificate and an engineering certificate, and performs sea service in a dual role on a vessel with propulsion power ≤750 kW, may count that sea service as qualifying sea service for one or both of the following: (a) a deck certificate; (b) an engineering certificate. 4.3 Recognition of other kinds of service The National Regulator may recognise qualifying sea service, in capacities or trades or on kinds of vessels, that is not recognised by this Marine Order as qualifying sea service according to its equivalence to: (a) the duration and frequency of voyages or refits; and (b) the kind of duties performed and their duration and frequency; and (c) the level of responsibility during the sea service; and (d) the relevance of the sea service to the certificate of competency applied for. Example Service on defence vessels Note For further information — see the AMSA website at http://www.amsa.gov.au . 4.4 Evidence (1) The applicant must give the National Regulator evidence of sea service accrual. (2) Evidence of sea service accrual must include the following: (a) vessel name; (b) vessel identification number; (c) vessel measured length; (d) kind of vessel; (e) area of operation; (f) duties performed; (g) propulsion type; (h) number of engines; (i) propulsion power of each engine; (j) total propulsion power (in kilowatts); (k) number of days at sea; (l) hours worked each day; (m) any other matter mentioned on the AMSA website. Note The AMSA website is at http://www.amsa.gov.au . (3) Without limiting subclause (1), the applicant may provide evidence in the following ways: (a) a declaration, in a form acceptable to the National Regulator; (b) a sea service log book approved in writing by the National Regulator or an AMSA approved task book; (c) a letter from the operator, owner, master or chief engineer of a vessel detailing the sea service accrued by the applicant. 4.5 Discounting service If the National Regulator considers that a period of qualifying sea service was completed at a time that is, or in circumstances that are, of little or no relevance to the certificate of competency for which the applicant applies, the National Regulator may discount all or part of the service.

## 4. Quick-add duty buttons

Quick add offers: var QUICK_DUTIES = ['D', 'GPH', 'INW', 'C', 'EIC', 'EW', 'E/ED', 'AE/ED', 'AEIC'];

## 5. Counting code (verbatim)

```js
  function hasCat(cats, e) { return cats.indexOf(e.category) !== -1 || (!!e.cat2 && cats.indexOf(e.cat2) !== -1); }
  function qualifying(ticket, categories, opts) {
    var res = { days: 0, catDays: 0, unverified: 0, notUnderway: 0, capped: 0, cap: 0 };
    entries.forEach(function (e) {
      if (categories && !hasCat(categories, e)) return;
      if (opts && opts.verifiedOnly && !e.supSig) return;   // only days a supervisor has signed
      var d = Number(e.days) || 0; res.catDays += d;
      var len = e.vesselLength === '' || e.vesselLength == null ? null : Number(e.vesselLength);
      var pow = e.vesselPower === '' || e.vesselPower == null ? null : Number(e.vesselPower);
      if (ticket.minLength && len !== null && len < ticket.minLength) return;
      if (ticket.minPower && pow !== null && pow < ticket.minPower) return;
      if (ticket.inboard && e.propulsion && e.propulsion !== 'I') return;
      if (ticket.inboardStrict && e.propulsion !== 'I') return;
      var needCommercial = ticket.commercial === 'always' || (ticket.commercial === 'with' && ((opts && opts.taskBook) || ticketState.taskBook) === 'with');
      if (needCommercial && e.operationType && e.operationType !== 'C') return;
      res.days += d; if (e.modeOfOperation === 'NUD' || e.modeOfOperation === 'NUE') res.notUnderway += d;
      if (e.operationType && e.operationType !== 'C') res.nonCommercial = (res.nonCommercial || 0) + d;
      if ((ticket.minLength && len === null) || (ticket.minPower && pow === null)) res.unverified += d;
    });
    // AMSA: sea service while the vessel is not underway counts up to 15% of the days a deck certificate needs, and 33% for an engineering certificate.
    // MO 505 Sch 4, 4.2(6)-(7): not-underway service counts up to 15% for deck certificates and 33% for engineering
    // certificates. GPH and Coxswain are 'dual certificates' and get no allowance (ticket.nuPct = 0).
    var pct = ticket.nuPct != null ? ticket.nuPct : ticket.group === 'Deck' ? 0.15 : ticket.group === 'Engineering' ? 0.33 : 0;
    if (res.notUnderway && pct === 0 && ticket.nuPct === 0) { res.cap = 0; res.capped = res.notUnderway; res.days -= res.capped; }
    else if (pct && res.notUnderway) {
      var tbMode = (opts && opts.taskBook) || ticketState.taskBook, reqDays = tbMode === 'with' ? ticket.withTaskBook : ticket.withoutTaskBook;
      res.cap = Math.floor(reqDays * pct);
      if (res.notUnderway > res.cap) { res.capped = res.notUnderway - res.cap; res.days -= res.capped; }
    }
    // Tickets with a minimum number of watch days (Master <45m, <100m): the total can't reach the requirement
    // until the watch days are there too, so "days to go" is the larger of the two shortfalls.
    // Master <24m without a task book: at least half the days must be on commercial vessels.
    if (ticket.nonCommercialMax && res.nonCommercial) {
      var m0 = (opts && opts.taskBook) || ticketState.taskBook, req0 = m0 === 'with' ? ticket.withTaskBook : ticket.withoutTaskBook, ncCap = Math.floor(req0 * ticket.nonCommercialMax);
      if (res.nonCommercial > ncCap) { res.ncCapped = res.nonCommercial - ncCap; res.days -= res.ncCapped; }
    }
    res.raw = res.days;
    if (ticket.subCategories && categories === ticket.categories) {
      var m = (opts && opts.taskBook) || ticketState.taskBook, req = m === 'with' ? ticket.withTaskBook : ticket.withoutTaskBook, subReq = m === 'with' ? ticket.subWithTaskBook : ticket.subWithoutTaskBook;
      var sub = qualifying(ticket.subInboard ? Object.assign({}, ticket, { inboard: true, inboardStrict: true }) : ticket, ticket.subCategories, opts).days;
      res.subDays = sub; res.subShort = Math.max(0, subReq - sub);
      res.days = Math.min(res.days, req - res.subShort);
    }
    return res;
  }
  function totalDays(onlySigned) {
    var sum = 0, overlap = 0;
    entries.forEach(function (e) {
      if (onlySigned && !e.supSig) return;
      var d = Number(e.days) || 0; sum += d; overlap += Math.min(Number(e.dual) || 0, d);
    });
    return Math.max(0, sum - Math.floor(overlap / 2));
  }
  function entryCountsFor(e, t, mode) {
    if (t.categories && !hasCat(t.categories, e)) return false;
    var len = e.vesselLength === '' || e.vesselLength == null ? null : Number(e.vesselLength), pow = e.vesselPower === '' || e.vesselPower == null ? null : Number(e.vesselPower);
    if (t.minLength && len !== null && len < t.minLength) return false; if (t.minPower && pow !== null && pow < t.minPower) return false; if (t.inboard && e.propulsion && e.propulsion !== 'I') return false;
    if ((t.commercial === 'always' || (t.commercial === 'with' && mode === 'with')) && e.operationType && e.operationType !== 'C') return false;
    return true;
  }
```

## 6. Known limits and open questions for AMSA

- **Prerequisite timing not checked:** MO 505 counts service only while holding the prerequisite (e.g. Master <24m for Master <45m; MED 2 for MED 1; MED 1 for Engineer Class 3). The app counts all logged days of the right kind; users are told in the ticket note.
- **Only the main pathway is calculated:** alternative pathways (workshop skills equivalent for MED 2/1 and Engineer Class 3; Engineer Watchkeeper 90 days; Master <100m via Mate <80m, 360/720 days all as OOW) are described in the notes, not calculated.
- **Hours:** days are entered as days. The 8-hour day and adding short periods (Sch 4, 4.2(2)-(3)) rely on the user.
- **GPH days for deck tickets:** not counted for Master Inland, <24m, <45m, <100m or Coxswain 1, pending AMSA's answer on whether GPH work is "deck capacity".
- **Coxswain (C) days:** counted for Coxswain 1, Master Inland, Master <24m and MED 3; not for Master <45m or <100m (coxswain duties are on vessels under 12m).
- **Dual role (Sch 4, 4.2(8)-(9)):** a dual-ticket day logs the day under both duties; the app does not check the 750 kW limit or that the person holds both certificates.
- **Blank vessel details count** (flagged "unverified") except for the MED 3 inboard minimum.
- **Discounting (Sch 4, 4.5) and recognition of other service (4.3)** are at AMSA's discretion and not modelled.
- **Five-year window** applies to renewals (s 9(3)); initial applications have no age limit on service in the app.

## 7. Test cases run against the app (all passed, 14 Dec 2026)

| Ticket | Logged | Expected | App result |
|---|---|---|---|
| Coxswain 1 | 100 INW + 30 C | 130 | 130 |
| Coxswain 1 | 140 D + 20 not underway | 140 | 140 |
| Master <24m, no task book | 300 recreational + 60 commercial | 240 (180 cap + 60) | 240 |
| Master <24m, task book | 100 recreational + 60 commercial | 60 | 60 |
| Master <24m, no task book | 100 + 100 not underway | 154 (15% of 360 = 54) | 154 |
| MED 3, no task book | 60 on outboard | 60 total, 0/30 inboard, not met | 60, 0/30, "30 more days on vessels with inboard diesel engines needed" |
| MED 3, no task book | 40 outboard + 30 inboard | 70, 30/30, met | 70, 30/30, met |
| MED 2, no task book | 50 GPH | 50 | 50 |
| GPH | 3 + 4 not underway | 3 | 3 |
| Master <45m, no task book | 300 D | 300, 0/240 watch, not met | 300, "240 more days in charge of a navigational watch needed" |
| Master <45m, no task book | 120 D + 240 INW | met | met |
| Master <45m, no task book | 100 D + 260 C | 100 (C not counted) | 100 |
