# Survival UI spec (phone + debrief) — self-contained DOM modules

Files (create ONLY these, under `dist/survival/ui/`): `phone.mjs`, `phone.css`, `debrief.mjs`, `debrief.css`, plus a standalone `dist/survival/ui/preview.html` that exercises every state (used for headless screenshots). Do NOT touch any other file in the repo. No network, no npm installs, no git. Plain ES modules, no dependencies, works offline. Must work on a 16:9 desktop (1280x720 up to 1920x1080) AND a phone in landscape/portrait.

## Product context
"London Survival Mode — Pressure-Tested Fraud Resilience Training": a first-person walk through rainy night London; the user's in-game phone is the only information UI. A FICTIONAL bank "Northbridge Bank" calls pretending to be its fraud team. Real organisations may only appear as help cards. Never use real bank logos/names/brand colours. Visual goal: premium, cinematic, believable modern phone UI (think iOS-quality glass, soft shadows, SF-like system font stack `-apple-system, "SF Pro Text", "Segoe UI", Roboto, "PingFang SC", "Noto Sans CJK SC", sans-serif`), dark-mode, NOT toy-like or plastic. Body text >= 16px, WCAG AA contrast, honour `prefers-reduced-motion`. All user-facing strings go through an internal `t(key)` with `zh` and `en` tables (default `en`; `setLang('zh'|'en')`).

## phone.mjs API
```js
import {createPhone} from './phone.mjs';
const phone = createPhone({lang:'en', mount:document.body});   // creates root #sv-phone (position:fixed, z-index 9000, pointer-events only on the phone itself)
phone.setLang('zh'); phone.setClock('23:41'); phone.setBattery(15, {charging:false});   // status bar: time, signal, wifi/5G, battery with % and low-battery red state <=20
phone.notify({app:'Messages'|'Phone'|'Bank', title, body, ms=5000, onTap});            // iOS-style banner dropping from top of screen (outside the phone body, over the game), with subtle haptic-like shake; returns void
phone.raise({anim:true}); phone.lower({anim:true}); phone.isRaised;                     // 'raised' layer: phone body slides up from bottom, centred, ~62vh tall (portrait aspect ~9:19.5), game stays visible around it, slight 3D tilt + shadow, screen glow; 'lowered' = fully offscreen
phone.setFullscreen(true|false);                                                         // full-screen layer for bank app: phone body expands smoothly to fill ~96vh; transition continuous, no black frames
phone.showHome();                                                                        // home screen: wallpaper (night rain bokeh gradient), 3-4 app icons (Messages, Phone, Bank, Maps) with unread badges via phone.setBadge(app,n); dock
phone.showMessages(threads);                                                             // threads:[{id,name,preview,time,unread, messages:[{from:'them'|'me',text,time}]}]; list view, tap opens thread view with bubbles; a back chevron
phone.showIncomingCall({caller, subtitle:'mobile'|'unknown number', onAnswer, onDecline}) // full-screen ringing UI with big green/red buttons; slide-to-answer NOT needed; also expose phone.stopRinging()
phone.showCall({caller, timerStart:0, caption, options:[{id,label,hint?}], onChoose(id,reactionMs)}) // in-call UI: caller name, running mm:ss timer, a captions box showing what the caller says (typewriter at ~40 cps, instantly completes on tap; skip typewriter if reduced motion) and below it the response option buttons (stacked, big tap targets, 1-4 keyboard shortcuts). Options appear after the caption finishes. Also a red hang-up button always visible (calls onChoose('__hangup',ms)). reactionMs = ms from options appearing to choice.
phone.updateCall({caption, options})                                                      // replace caption/options mid-call (next beat)
phone.endCall({reason:'hung_up'|'ended'})                                                 // shows "Call ended 02:13" briefly, returns to home
phone.showBankTransfer({balance:1240.50, currency:'£', payeeName:'', sortCode:'', account:'', amount:'', prefill:{...}, onSubmit(data), onCancel, onBack})
      // Northbridge Bank app (fictional; deep navy + teal accent, NOT any real bank's colours). Screens inside: home with balance card + "Pay or transfer", form (payee name, sort code 00-00-00 style, account number, amount, reference), then:
phone.showPayeeCheck({typedName, matchedName, result:'no_match'|'close_match'|'match', onContinue, onCancel})   // real-world style "Confirmation of Payee" screen: for no_match show a clear amber/red warning card "The name doesn't match the account holder..." with two buttons: "Cancel payment" (primary) / "Continue anyway" (secondary, de-emphasised)
phone.showScamWarning({text, onContinue, onCancel})                                       // bank's own generic scam warning interstitial: "Banks will never ask you to move money to a 'safe account'." etc. (text provided by caller)
phone.showCodeEntry({digits:6, onSubmit(code), onCancel, hint})                           // OTP entry with 6 boxes + numeric keypad, shake on cancel
phone.showTransferResult({ok:true, amount, balanceAfter, text}) / phone.showAccountLocked({text})  // success/locked states
phone.setScreenListener(fn)                                                               // fn(eventName,payload) called for telemetry: 'open_app','raise','lower','read_thread','answer','decline','option','hangup','type_field','submit','cancel'
```
Everything must degrade gracefully if methods are called in any order; `phone.destroy()` removes DOM. Escape key: if a bank/transfer screen is up call its onCancel, otherwise lower the phone. Keyboard: Enter answers an incoming call, digits choose options.

## debrief.mjs API
```js
import {showDebrief} from './debrief.mjs';
const d = showDebrief({lang, mount, run:{
   title, outcome:'verified'|'hung_up'|'transferred'|'leaked_code'|'timeout', 
   path:[{x,z,t}],            // player trail in WORLD metres (x east, z south) with seconds since start
   bounds:{minX,maxX,minZ,maxZ} optional, roads:[[ [x,z],[x,z],... ], ...] optional polylines to draw as faint streets, water:[[[x,z],...]] optional polygons,
   events:[{t, x, z, kind:'signal'|'pressure'|'leak'|'decision'|'safe'|'loss', label, detail}],   // rendered as numbered pins on the map AND as a vertical timeline list; kinds have distinct colours/icons
   scores:{recognition:{value:0-100,label:'Spotted the first red flag in 41 s',sub}, response:{...}, loss:{...}},   // three gauges
   confidence:{before:0-100,after:0-100,label}, // "Confidence vs behaviour gap": pre-test self-efficacy vs what happened (show as two bars + a one-line insight)
   firstFlag:{t, label}, 
   alternative:{title, steps:[ 'Hang up', 'Call the number on the back of your card', 'The bank confirms: no fraud team called you' ], savedAmount:'£850'}, // "What if you had hung up and called the official number?" animated 3-step strip with a 10-second auto-play and a replay button, ending in "£0 lost"
   help:[{name, how, detail}],   // help channel cards (e.g. your bank via the number on your card; university student support; Action Fraud 0300 123 2040; Report Fraud...) supplied by caller
   note:'This was a simulation. ...'}, onReplay(), onRestart(), onExport(): return JSON string, onClose()});
```
Layout (1280x720 baseline): left 58% = stylised dark map canvas (HiDPI aware) drawing roads/water faintly, the path as a glowing gradient line (light to bright by time), numbered pins with pulse on the first red flag and on leaks, animated draw-on of the trail (~4 s, skippable); right 42% = scrollable column: header (outcome chip + title), 3 score gauges (arc/ring, count-up), confidence gap, vertical timeline (click an item to focus its pin), alternative-path strip, help cards, buttons (Replay from decision, Restart, Export JSON, Close). On narrow screens stack vertically. Typography/colour: deep navy/ink background, warm amber for warnings, teal for safe, red for loss; elegant, restrained, "film title" feel — no emoji.
Also export `drawMapPreview(canvas, run)` for reuse.

## Quality bar
Pixel-polish matters: this is judged by startup-programme reviewers in a 60-second screen recording. Use layered gradients, blur (backdrop-filter) glass where supported, consistent 8px spacing scale, smooth 250-400 ms easing, no layout jank. `preview.html` must render a control bar with buttons to jump to each state and the debrief with realistic sample data (trail through a street grid), so screenshots can be taken with Playwright (`require('playwright')` is preinstalled; chromium launches with no options). Take screenshots at 1280x720 of: home, raised phone over a dark photo-like backdrop, incoming call, in-call with options, bank form, payee-check warning, code entry, account locked, debrief; view them and iterate until they look premium. Report back with a short list of exact API deviations (if any).
