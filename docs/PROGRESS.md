# Progress log
- 2026-12-11 19:50 UTC: project copied, PRD + handoff added. Exploring hooks (player body, HUD, wanted, time/weather, title flow).

## 2026-12-12 (UTC) — playable prototype
- `dist/survival/` added: `boot.mjs` (title + consent form), `survival.mjs` (scenario: walk → gate refuses card → fake fraud call → bank flow → debrief), `ui/` (phone + debrief UI), `survival.css`.
- `dist/index.html` minimal hooks only (`SURVIVAL` flag; `?classic` restores the original sandbox). GTA combat/HUD hidden, first-person, weapon view-model hidden.
- Verified headless (SwiftShader, very slow frames): title, walk, gate (red), ring, call, bank form screens. See `docs/DEMO-SCRIPT.md` for recording.
- Known: headless cannot test audio; ringtone/TTS untested. Hunyuan tower/palace GLB licence (UK exclusion) must be checked before any commercial use. PRD stat "45% NCA" should read ONS ≈46% (year to Jun 2026).
