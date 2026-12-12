# London Survival Mode — handoff (for Claude / Codex)

New project forked from `gta-london-v086` at commit 378408f (copy only; the original repo must NOT be modified).
Product spec: `docs/PRD-london-survival-mode.md` (final PRD, 2026-12-11). Application deadline: 2026-12-12 (IdeaForge IF27).

## Decisions (2026-12-11)
- Keep the existing 3D London (Strand / Somerset House / Westminster, incl. Hunyuan tower + palace) for the demo.
  South Kensington is NOT in the map (map centre 51.5115,-0.116, r=2000 m). Licence note: Hunyuan3D 2.0 community licence excludes EU/UK/South Korea — verify before any commercial use.
- Demo scenario: "Last Train" — rainy night, phone at 15%, failed ticket gate, call from a FICTIONAL bank ("Northbridge Bank"), one decision (transfer or not), debrief with map timeline + 3 metrics.
- First-person default (the stock player body is the archangel). Remove/hide GTA content (weapons, wanted stars, police, vehicle combat, angel branding) in survival mode.
- Fictional brands only inside the simulation; real organisations appear only as help-channel cards. No data collected beyond local browser storage in the demo. Scripts authored in advance (no runtime LLM).
- Repo is public (user's choice) so GitHub Pages can serve the demo link.

## Status
See `docs/PROGRESS.md` (kept current by whoever is working).

## Status 2026-12-12 night
Playable prototype pushed (`dist/survival/*`). Flow verified headless: title → walk → gate red → call → bank form → payee warning → scam warning → code → result → debrief with real map roads. Untested: audio (ringtone/TTS), the "verify/hang up" branches' debrief visuals, mobile touch controls, real-GPU performance.
Next ideas: polish visuals (puddle reflections, station interior), Quiet condition check, verify branch debrief, README with product link, fix PRD "45% NCA" → ONS ≈46%.
Pages: repo Settings → Pages → Source = GitHub Actions, then run workflow "Publish game". Recording: see docs/DEMO-SCRIPT.md.
