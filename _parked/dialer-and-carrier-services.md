# Parked services (removed from byltrex.com on 2026-11-16, to add back later)

This folder starts with "_" so GitHub Pages does not publish it.

## 1. Service cards — paste back into index.html inside <div class="bento">, after the "Hosted VICIdial Dialers" card

```html
      <article class="card">
        <div class="ico"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg></div>
        <h3>Dialer Setup &amp; Management</h3>
        <p>Campaigns, lists, in-groups, transfers, answering machine detection and maintenance, set up and kept running.</p>
      </article>
      <article class="card">
        <div class="ico"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z"/></svg></div>
        <h3>Carrier &amp; SIP Setup</h3>
        <p>SIP trunks connected and tuned: routing, caller ID, call limits and spend controls, so calls connect cleanly.</p>
      </article>
```

## 2. Form dropdown options — paste back after <option>Hosted VICIdial Dialers</option>

```html
              <option>Dialer Setup &amp; Management</option>
              <option>Carrier &amp; SIP Setup</option>
```

## 3. Schema (JSON-LD, line ~32 of index.html)

- Add back to "serviceType": "Dialer Setup and Management", "Carrier and SIP Setup"
- Description was: "AI fronter bots for VICIdial call centers, hosted VICIdial dialers, dialer setup and management, carrier and SIP setup, AI voice agents, SaaS and automation."

## 4. Layout

While these are removed, the "SaaS & Automation" card has class `card wide` (full width).
When adding the two cards back, remove `wide` from it so the grid returns to the original layout.
