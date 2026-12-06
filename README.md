# KSC Sizing Calculator

A static, offline-capable calculator for sizing Kaspersky Security Center (KSC) hardware. Enter the platform, number of managed devices, architecture and optional components, and it returns recommended CPU, RAM, disk and IOPS for each host, plus the firewall ports to open and architecture warnings.

Figures transcribed from Kaspersky documentation are labelled with their source. Interpolated figures between official tiers are marked **est.** in the results.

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
