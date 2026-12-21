# Playbook: Forensics (Read-Only)

Diagnose a live symptom (shader mismatch, flicker, jank, stalled animation, leak, layout shift) **before touching code.**

1. Capture real instrumentation on the matching surface (or inspect an already-captured artifact):
   - **Live UI:** CDP trace, 60fps `rAF` hover/scrub telemetry (snaps, blank flashes, padding crush, stretched SVG), console/network log, CPU profile, or heap snapshot + 1 targeted screenshot.
   - **Captured trace (`trace-forensics`):** `.cpuprofile`, `.heapsnapshot`, `.json.gz`, or spindump → parse/query in a subagent, attribute hot stacks to exact source symbols, diff against a paired baseline if available.
2. Reduce the signal to the smoking gun (parse huge logs in a subagent to save context).
3. Prove the mechanism cheaply (CDP eval probe or isolated minimal repro). For perf questions, check the 7-question `benchmark-checklist` before blaming a symbol.
4. Pinpoint exact file, symbol, and line.

**Perf fix order (cheapest first):** don't do it → don't do it again → do it less → do it later → do it when they're not looking → do it concurrently → do it cheaper.

**Reply:** signal captured, smoking gun, proof of mechanism, source location, artifact paths. Hand off to [bug-fix.md](bug-fix.md) or [hillclimb.md](hillclimb.md) once proven.
