# Biotale Design System

## Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Display / headings | DM Serif Display | 700 | Page titles, hero headlines |
| UI / body | DM Sans | 300–800 | Everything else |
| Numbers / code | JetBrains Mono | 400–700 | KPIs, scores, code blocks |

### Google Fonts import (always include all three)
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### CSS variable names
```css
--sans: 'DM Sans', system-ui, sans-serif;
--serif: 'DM Serif Display', Georgia, serif;
--mono: 'JetBrains Mono', monospace;
```

---

## Colour System — Biotale Core (light theme)

```css
:root {
  /* Backgrounds */
  --bg:      #F4F5F7;   /* page background */
  --white:   #FFFFFF;   /* card/panel background */
  --muted:   #ECEEF2;   /* subtle fill, chip backgrounds */
  --muted2:  #F8F9FA;   /* slightly off-white panels */

  /* Borders */
  --border:  #E2E4EA;   /* standard border */
  --border-l:#EDEEF2;   /* lighter border (card edges) */

  /* Brand */
  --blue:    #0143FF;
  --blue-bg: #EBF0FF;
  --blue-dim: rgba(1,67,255,0.06);
  --blue-dim2:rgba(1,67,255,0.12);
  --cyan:    #20CEFE;

  /* Semantic */
  --green:   #0D9668;   --green-bg:  #E8F5EF;   --green-d: #047857;
  --amber:   #D97706;   --amber-bg:  #FFF8EB;
  --red:     #DC2626;   --red-bg:    #FFF1F1;
  --purple:  #7C3AED;   --purple-bg: #F3EEFF;
  --gold:    #C9A84C;   --gold-bg:   rgba(201,168,76,0.10);
  --bleed:   #C8200E;   --bleed-bg:  #FFF1EF;

  /* Text */
  --t1: #111827;   /* primary text */
  --t2: #4B5563;   /* secondary text */
  --t3: #9CA3AF;   /* tertiary / labels */
  --t4: #D1D5DB;   /* placeholders / dividers */
}
```

## Colour System — ARIS Variant

```css
:root {
  /* Override brand tokens */
  --teal:    #00A896;
  --teal-bg: #E6F7F5;
  --teal-d:  #007A6E;
  --teal-dim:rgba(0,168,150,0.08);
  --navy:    #0D1B3E;
  --navy2:   #1A2B52;
  --navy3:   #243260;

  /* Override text tokens */
  --t1: #0D1B3E;
  --t2: #3D4F6E;
  --t3: #8A97AE;
  --t4: #C5CCD8;

  /* Keep same: red, amber, purple, blue, green, gold */
}
```

---

## Urgency Band System

Every use case has an urgency band — a coloured signal showing the type of risk/opportunity.

| Band | Token | Hex | Usage |
|------|-------|-----|-------|
| Cost Bleed | `--bleed` | #C8200E | Labour cost runaway, billing errors |
| Falling Behind | `--blue` | #0143FF | Competitive gap, peers ahead |
| Ops Ceiling | `--purple` | #7C3AED | Manual process hitting capacity |
| Double-Sided Risk | `--amber` | #D97706 | Both cost and revenue exposure |
| Talent Hemorrhage | `--green` | #0D9668 | Attrition / hiring crisis |
| Moonshot | `--gold` | #C9A84C | High-effort, high-reward transformation |

### Badge HTML pattern
```html
<span class="badge badge-bleed">⬤ Cost Bleed</span>
<span class="badge badge-invest">✦ Invest</span>
<span class="badge badge-active">Active</span>
```

### Badge CSS
```css
.badge {
  display: inline-flex; align-items: center; gap: 2px;
  font-size: 8.5px; font-weight: 800; padding: 2px 8px;
  border-radius: 4px; text-transform: uppercase; letter-spacing: .3px;
}
.badge-bleed   { color: var(--bleed);  background: var(--bleed-bg); }
.badge-invest  { color: var(--green);  background: var(--green-bg); }
.badge-moon    { color: #8A6B28;       background: rgba(201,168,76,.12); }
.badge-harvest { color: var(--blue);   background: var(--blue-bg); }
.badge-active  { color: var(--green);  background: var(--green-bg); }
.badge-review  { color: var(--amber);  background: var(--amber-bg); }
.badge-draft   { color: var(--t3);     background: var(--muted); }
```

---

## Animation System

```css
/* Easings */
--ease:   cubic-bezier(0.16, 1, 0.3, 1);    /* standard decelerate */
--spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* springy overshoot */

/* Core keyframes — always define these */
@keyframes fadeUp   { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn   { from{opacity:0} to{opacity:1} }
@keyframes slideRight { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
@keyframes barGrow  { from{width:0} to{width:var(--w)} }
@keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.4} }
@keyframes spin     { to{transform:rotate(360deg)} }
@keyframes scaleIn  { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
```

### Usage patterns
```css
/* Staggered card entrance */
.card { animation: fadeUp 0.4s var(--ease) both; }
.card:nth-child(2) { animation-delay: 0.05s; }
.card:nth-child(3) { animation-delay: 0.10s; }

/* Animated progress bar — set --w as CSS var on element */
.bar-fill { animation: barGrow 0.8s var(--ease) both; }
/* HTML: <div class="bar-fill" style="--w:75%;width:75%"></div> */
```

---

## Shell / Layout Patterns

### App shell (authenticated pages)
```css
.shell { display: grid; grid-template-columns: 256px 1fr; height: 100vh; overflow: hidden; }
html, body { height: 100%; overflow: hidden; } /* critical — prevents scroll bleed */
```

### Two-panel workbench (left content + right inspector)
```css
.body-grid { display: grid; grid-template-columns: 1fr 360px; height: calc(100vh - 52px); overflow: hidden; }
.left-col  { overflow-y: auto; padding: 24px 24px 80px; }
.right-panel { border-left: 1px solid var(--border-l); background: var(--white); overflow-y: auto; }
```

### Onboarding two-column (sidebar + content)
```css
.ob-shell { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; }
.sidebar  { height: 100vh; position: sticky; top: 0; }
.ob-main  { overflow-y: auto; display: flex; flex-direction: column; }
```

---

## Core Component Patterns

### Card
```css
.card {
  background: var(--white);
  border: 1.5px solid var(--border-l);
  border-radius: 14px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
/* hover lift */
.card:hover { transform: translateY(-2px); box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
```

### KPI card
```css
.kpi-mini { padding: 16px 18px; border-radius: 12px; background: var(--white); border: 1px solid var(--border-l); }
.kpi-mini-label { font-size: 9px; font-weight: 700; color: var(--t3); text-transform: uppercase; letter-spacing: .7px; }
.kpi-mini-val   { font-family: var(--mono); font-size: 26px; font-weight: 800; line-height: 1; letter-spacing: -1px; }
```

### Section label (divider with text)
```css
.section-label {
  font-size: 10px; font-weight: 700; color: var(--t3);
  text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.section-label::after { content: ''; flex: 1; height: 1px; background: var(--border-l); }
```

### Button system
```css
.btn { display: inline-flex; align-items: center; gap: 5px; padding: 9px 18px; border-radius: 9px; font-family: var(--sans); font-size: 13px; font-weight: 700; cursor: pointer; border: 1.5px solid transparent; transition: all .2s; }
.btn:hover { transform: translateY(-1px); }
.btn-primary { background: var(--blue); color: #fff; box-shadow: 0 4px 14px rgba(1,67,255,.25); }
.btn-primary:hover { background: #0035D4; }
.btn-outline { background: var(--white); color: var(--t2); border-color: var(--border); }
.btn-outline:hover { border-color: var(--blue); color: var(--blue); }
.btn-sm { padding: 6px 12px; font-size: 11px; border-radius: 7px; }
```

### Tab navigation
```css
.tab-nav { display: flex; gap: 2px; border-bottom: 1px solid var(--border-l); }
.tab {
  padding: 9px 16px; border: none; cursor: pointer; font-family: var(--sans);
  font-size: 12px; font-weight: 500; color: var(--t3); background: transparent;
  border-bottom: 2px solid transparent; border-radius: 8px 8px 0 0; transition: all .15s;
}
.tab:hover  { color: var(--t2); background: var(--muted); }
.tab.active { color: var(--blue); font-weight: 700; background: var(--blue-bg); border-bottom-color: var(--blue); }
```

### Search box
```css
.search-wrap {
  display: flex; align-items: center; gap: 8px; padding: 9px 13px;
  border-radius: 10px; background: var(--white); border: 1.5px solid var(--border-l);
  transition: all .2s;
}
.search-wrap:focus-within { border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-dim); }
```

### Toast notification
```css
.toast {
  position: fixed; bottom: 24px; left: 50%;
  transform: translateX(-50%) translateY(80px);
  background: var(--t1); color: #fff; padding: 12px 20px; border-radius: 10px;
  font-size: 13px; font-weight: 600; z-index: 999;
  transition: transform .3s var(--ease); white-space: nowrap;
  box-shadow: 0 12px 40px rgba(0,0,0,.12);
}
.toast.show { transform: translateX(-50%) translateY(0); }
```

```js
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
```

---

## Sidebar — Biotale Core

The sidebar is white with a navy-accented active state. Always 256px wide.

```css
.sidebar { background: var(--white); border-right: 1px solid var(--border-l); width: 256px; }
.sb-item { /* base */ color: var(--t2); }
.sb-item:hover { background: var(--muted); }
.sb-item.active { background: var(--blue-bg); color: var(--blue); font-weight: 700; border: 1px solid rgba(1,67,255,.1); }
.sb-item .badge { background: var(--muted); color: var(--t3); } /* count badge */
.sb-item.active .badge { background: rgba(1,67,255,.1); color: var(--blue); }
```

## Sidebar — ARIS Variant

The sidebar is dark navy. Active state uses teal.

```css
.sidebar { background: var(--navy); }
.sb-item { color: rgba(255,255,255,.45); }
.sb-item:hover { background: rgba(255,255,255,.06); color: rgba(255,255,255,.8); }
.sb-item.active { background: rgba(0,168,150,.15); color: var(--teal); border: 1px solid rgba(0,168,150,.25); }
```

---

## Scrollbar (always apply)

```css
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
```

---

## Shadow tokens

```css
--sh-sm: 0 1px 3px rgba(0,0,0,0.04);
--sh-md: 0 4px 20px rgba(0,0,0,0.07);
--sh-lg: 0 12px 48px rgba(0,0,0,0.12);
```

---

## Biotale Logo SVG (inline — use everywhere)

```html
<svg width="22" height="28" viewBox="0 0 31.72 40" fill="none">
  <g clip-path="url(#lm)">
    <path d="M31.72 19.98c-6.46-6.46-16.98-6.46-23.45 0l-5.85 5.85c-3.23 3.23-3.23 8.47 0 11.7 3.23 3.24 8.47 3.24 11.7 0l17.6-17.55z" fill="#0143FF"/>
    <path d="M31.72 19.98c-6.46 6.47-16.98 6.47-23.45 0l-5.85-5.85c-3.23-3.23-3.23-8.47 0-11.7 3.23-3.24 8.47-3.24 11.7 0l17.6 17.55z" fill="#20CEFE"/>
    <path d="M31.49 19.98c-6.38 6.28-16.63 6.28-23.02 0 6.39-6.28 16.64-6.28 23.02 0z" fill="#01FFFF" stroke="#01FFFF" stroke-width=".28"/>
  </g>
  <defs><clipPath id="lm"><rect width="31.72" height="40" fill="white"/></clipPath></defs>
</svg>
```

## ARIS Logo SVG (inline)

```html
<svg width="28" height="28" viewBox="0 0 40 40" fill="none">
  <rect width="40" height="40" rx="8" fill="#00A896"/>
  <path d="M14 20h12M20 14v12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
</svg>
```

---

## Common mistakes to avoid

| ❌ Wrong | ✅ Right |
|---------|---------|
| `overflow:hidden` on body only | Set on both `html` and `body` for shell pages |
| Hardcoded grey like `#999` | Use `var(--t3)` |
| `font-family: sans-serif` | `font-family: var(--sans)` |
| `border-radius: 8px` on main cards | `border-radius: 14px` for large cards, `10–12px` for inner |
| Dark background on Biotale pages | All Biotale backgrounds are white or `var(--bg)` |
| `Alex Kim` in any file | Always `Navin Peiris`, `VP Strategy & AI`, initials `NP` |
| `background: var(--ink)` | This token does not exist — use `var(--navy)` for dark bg |
