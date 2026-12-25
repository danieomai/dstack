# Playbook: Crew

Several helpers at once, in one or more projects. **Trial:** drawn from one day of measurements on one 16 GB machine; not yet tested as a playbook.

1. Use a helper only for independent work. Start with 2 per project and about 6 per machine, then adjust to what you measure (20+ jammed that machine, 2–7 ran freely; between is unmeasured).
2. Before splitting, find the file every branch would edit (often one big test file) and split it first. Name the merge order now, widest change last.
3. State model and effort in every brief; never let a helper inherit them:
   - Mid-size model, medium effort (e.g. Sonnet): clear building, tests, wording, pictures.
   - Large model, high effort (e.g. Opus): hard logic, data safety, design, reviews.
   - Never maximum effort. If the mid-size model fails the same check twice, give the job to the large one.
4. Queue tests, builds, and browsers so only a few run at once; give jobs under 30 s a lane of their own.
5. A built-in helper never waits over 4 minutes on one command: its prompt cache expired after 5 where measured, and then the whole conversation is paid for again. Give long tests to the lead or a separate session. They still all run.
6. When it gets slow or the usage limit climbs fast, measure before tuning: helper count, swap, queue, plan percentage. Cut helpers first.

**Reply:** helpers and models used, merged / open branches, failed checks and work done twice, plan percentage at start and end.
