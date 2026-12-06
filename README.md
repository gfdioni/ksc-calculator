# KSC Sizing Calculator

A static, offline-capable calculator for sizing Kaspersky Security Center (KSC) hardware. Enter the platform, number of managed devices, architecture and optional components, and it returns recommended CPU, RAM, disk and IOPS for each host, plus the firewall ports to open and architecture warnings.

Figures transcribed from Kaspersky documentation are labelled with their source. Interpolated figures between official tiers are marked **est.** in the results.

**Web Console is mandatory** on both Windows and Linux — it is always installed, sized (Windows 4 cores / 8 GB / 40 GB, Linux 2 cores / 4 GB / 40 GB), listed in the port tables and included in Copy Summary and print. A **Patch Management & Vulnerability Assessment** toggle switches the Windows DBMS recommendation away from SQL Server Express (whose 10 GB database limit is too small for the metadata volume) and raises a matching warning. Windows builds always show a warning that **Windows Server 2012 R2** is end of life and cannot run a modern browser for the Web Console; only Windows Server 2016 / 2019 / 2022 / 2025 are listed as supported.

## Languages

The UI, alerts, host cards, firewall tables, Copy Summary markdown and print output are fully bilingual: **Indonesian (default)** and **English**. Toggle with the `ID | EN` control in the header; the choice is stored in `localStorage` (`ksc-lang`) and survives reloads. Number formatting follows the language (10.000 vs 10,000). All user-facing strings live in the `i18n` block of `sizing-rules.js` as flat keys with an Indonesian override table — anything missing in Indonesian falls back to English.

## Topology

With the **Distributed** architecture selected, a *Component placement* panel lets you choose, per component, whether it runs **separate** (dedicated server) or **co-located** on the Administration Server host: DBMS (default separate), Web Console (default separate) and update repository (default co-located, adds ≈ 50–100 GB disk). Results then render one host card per machine (Host 1 — Administration Server plus any co-located names, Host 2 — DBMS, Host 3 — Web Console, Host 4 — update repository). Co-located components add their CPU, RAM, disk and IOPS on top of the combined-host tier row (IOPS summed linearly, a conservative estimate); Linux swap is 1.5 × the summed RAM. When at least one component is separate, an *Inter-host ports* table shows the firewall routes to open (Admin Server → DBMS 1433/5432 by recommended engine, Web Console host → Admin Server 13299 TLS, browser → Web Console host 8080 TLS, and a client devices → update host note). Host cards and the inter-host matrix appear in Copy Summary and print. **All-in-One** hides the panel — everything co-located on a single host.

## Official sources

- KSC Linux 17 hardware requirements — https://support.kaspersky.com/ksc-linux/17/96255
- KSC Linux 17 sizing (DBMS + Admin Server) — https://support.kaspersky.com/ksc-linux/17/92567
- KSC Windows 15.1 hardware requirements — https://support.kaspersky.com/KSC/15.1/en-US/92567.htm
- Kaspersky support lifecycle — https://support.kaspersky.com/corporate/lifecycle

Secondary references (Linux 17 and Windows 15.1 Admin Server / Web Console requirements, DBMS selection, ports, distribution points) are linked in the page footer.

## Versions

The version dropdown covers **KSC Linux 17, 16.3, 16.2, 16.1, 16.0, 15.4, 15.3** and **KSC Windows 15.1, 14.2**. The sizing matrix tracks the latest supported release per platform (KSC Linux 17, KSC Windows 15.1); older selections show the latest matrix with a note pointing at their own docs. Status and dates come from the Kaspersky lifecycle page. **KSC Windows 14.2 is past end of support (Jun 16, 2026)** and is shown as legacy.

## Deploy

No build step and no dependencies. The four files (`index.html`, `style.css`, `sizing-rules.js`, `app.js`) run straight from the filesystem by opening `index.html`.

**Vercel** — Git import, framework preset "Other", build command empty, Output Directory `.`. Or from this folder:

```
npx vercel --prod
```

**Cloudflare Pages** — connect the repo, build command none, output directory `/`.

**GitHub Pages** — push to `main`, Settings → Pages → deploy from branch `main`, folder `/`.

## Security & licensing

`index.html` carries `<meta name="robots" content="noindex, nofollow">`; on Vercel `vercel.json` adds the `X-Robots-Tag: noindex, nofollow` and `X-Frame-Options: DENY` headers plus `cleanUrls`. Released under the MIT License — see `LICENSE`.

## Updating the sizing data

All numbers and strings live in `sizing-rules.js`, in the single `window.KSC_DATA` object. Each value is tagged `[OFFICIAL <doc-id>]` or `[ESTIMATE — interpolated between official anchors]`. When Kaspersky publishes new requirements, edit the relevant platform block (`win` or `linux`): the `tiers` array (one row per device band with `max`, Admin Server, DBMS-host and combined-host specs), the Web Console specs, the DBMS guidance and the ports. Set `official: false` on any figure that is an estimate so the `est.` badge appears.

`app.js` only reads this object and renders it, so no other file needs to change.
