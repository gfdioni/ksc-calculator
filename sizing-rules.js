/*
 * KSC sizing data — the single file to edit when Kaspersky requirements change.
 * Tags: [OFFICIAL <doc-id>] = transcribed; [ESTIMATE — interpolated] = derived.
 * docs: 255791 Admin Server reqs, 255792 Web Console reqs, 92567 sizing tests,
 * 92403 DBMS selection, 154282 distribution points, 158830 ports.
 * Role fields: c cores, cr rec cores, ghz clock, ram GB, disk GB (1024 = 1 TB),
 * diskKind RAID label, iops minimum, official false = "est." badge,
 * bundled = DBMS on the AS itself.
 */
window.KSC_DATA = {
  meta: {
    product: "KSC Sizing Calculator",
    footnote: "Interpolated figures are estimates. Verify against official Kaspersky documentation for your version.",
    sources: [
      { label: "KSC Linux 17 hardware requirements", url: "https://support.kaspersky.com/ksc-linux/17/96255" },
      { label: "KSC Linux 17 sizing (DBMS + Admin Server)", url: "https://support.kaspersky.com/ksc-linux/17/92567" },
      { label: "KSC Windows 15.1 hardware requirements", url: "https://support.kaspersky.com/KSC/15.1/en-US/92567.htm" }
    ],
    refs: [
      { label: "Kaspersky support lifecycle", url: "https://support.kaspersky.com/corporate/lifecycle" },
      { label: "Linux 17 Admin Server requirements", url: "https://support.kaspersky.com/ksc-linux/17/255791" },
      { label: "Linux 17 Web Console requirements", url: "https://support.kaspersky.com/ksc-linux/17/255792" },
      { label: "Windows 15.1 Admin Server requirements", url: "https://support.kaspersky.com/ksc/15.1/255791" },
      { label: "Windows 15.1 Web Console requirements", url: "https://support.kaspersky.com/ksc/15.1/255792" },
      { label: "DBMS selection (Linux)", url: "https://support.kaspersky.com/ksc-linux/17/92403" },
      { label: "DBMS selection (Windows)", url: "https://support.kaspersky.com/ksc/15.1/92403" },
      { label: "Ports (Linux)", url: "https://support.kaspersky.com/ksc-linux/17/158830" },
      { label: "Ports (Windows)", url: "https://support.kaspersky.com/ksc/15.1/158830" },
      { label: "Distribution points", url: "https://support.kaspersky.com/ksc/15.1/154282" }
    ]
  },

  /* ------------------------------------------------- VERSIONS [OFFICIAL lifecycle]
     st: latest = "Latest recommended", supported = "Supported (legacy)",
     eos = end of support. Dates from support.kaspersky.com/corporate/lifecycle. */
  versions: {
    legacyNote: "Sizing matrix shown is from the latest supported release (KSC Linux 17 / KSC Windows 15.1) — check the linked docs for your version.",
    win: {
      name: "KSC for Windows", short: "KSC for Windows", latest: "15.1", latestLabel: "KSC Windows 15.1",
      list: [
        { v: "15.1", st: "latest", full: "Oct 7, 2028", eos: "Oct 8, 2029", url: "https://support.kaspersky.com/ksc/15.1/96255" },
        { v: "14.2", st: "eos", full: "Jun 15, 2025", eos: "Jun 16, 2026", ended: true, url: "https://support.kaspersky.com/ksc/14.2/96255" }
      ]
    },
    linux: {
      name: "KSC for Linux", short: "KSC for Linux", latest: "17", latestLabel: "KSC Linux 17",
      list: [
        { v: "17", st: "latest", full: "Oct 7, 2028", eos: "Oct 8, 2029", url: "https://support.kaspersky.com/ksc-linux/17/96255" },
        { v: "16.3", st: "supported", full: "Jun 30, 2028", eos: "Jul 1, 2029", url: "https://support.kaspersky.com/ksc-linux/16.3/96255" },
        { v: "16.2", st: "supported", full: "Apr 9, 2028", eos: "Apr 10, 2029", url: "https://support.kaspersky.com/ksc-linux/16.2/96255" },
        { v: "16.1", st: "supported", full: "Dec 19, 2027", eos: "Dec 20, 2028", url: "https://support.kaspersky.com/ksc-linux/16.1/96255" },
        { v: "16.0", st: "supported", full: "Jun 30, 2027", eos: "Jul 1, 2028", url: "https://support.kaspersky.com/ksc-linux/16/96255" },
        { v: "15.4", st: "supported", full: "Mar 28, 2027", eos: "Mar 29, 2028", url: "https://support.kaspersky.com/ksc-linux/15.4/96255" },
        { v: "15.3", st: "supported", full: "Apr 3, 2027", eos: "Apr 4, 2028", url: "https://support.kaspersky.com/ksc-linux/15.3/96255" }
      ]
    }
  },

  presets: [
    { label: "< 100", value: 50 },
    { label: "100–1,000", value: 500 },
    { label: "1,001–5,000", value: 2500 },
    { label: "5,001–10,000", value: 7500 },
    { label: "> 10,000", value: 20000 }
  ],

  /* ---------------------------------------------------------------- WINDOWS */
  win: {
    label: "KSC for Windows (15.1)",
    cap: 100000,
    defaultGhz: 2.5,
    mount: "Local data volume on the Administration Server; RAID recommended.",
    iops: "RAID recommended for the data volume.",
    software: "Windows Server 2012 R2–2025 · MDAC 2.8 · Windows DAC 6.0 · Windows Installer 4.5",
    notes: {
      asMin: "Minimum 1.4 GHz CPU, 4 GB RAM, 10 GB disk.",
      vpm: "Use 100 GB disk when Vulnerability & Patch Management is enabled.",
      sync: "Synchronization interval: 15 min at 10,000 devices, 150 min at 100,000.",
      dbData: "Database ≈ 100 GB plus ≈ 200 GB transaction log at scale.",
      remoteDb: "Remote SQL Server requires the same Windows domain or a two-way trust."
    },
    dbms: {
      low: "SQL Server Express (local, free)",
      high: "SQL Server Standard / Enterprise",
      threshold: 10000,
      port: "1433",
      portLabel: "Microsoft SQL Server",
      versions: "SQL Server 2016+ (2017/2019/2022/2025) · MySQL 8.0.20+ < 50,000 · MariaDB 11.4/11.8/12.3 < 20,000 · PostgreSQL 15.x / Postgres Pro 16–18 < 50,000",
      alts: "Alternatives: MySQL and PostgreSQL below 50,000 devices; MariaDB below 20,000.",
      expressNote: "SQL Server Express: single Administration Server, under 10,000 devices, no Windows Update synchronization, dedicated instance only."
    },
    web: {
      c: 4, ghz: 2.5, ram: 8, disk: 40, official: true,
      os: "Windows Server 2012 R2–2025",
      mount: "Data on the Web Console host.",
      browser: "Minimum 1366×768; modern browser with TLS support."
    },
    /* [OFFICIAL 92567 + 255791] anchor rows; monotone [ESTIMATE] fill between them */
    tiers: [
      { max: 100, name: "< 100", /* [ESTIMATE] */ as: { c: 2, ram: 4, disk: 10, iops: 0, official: false }, db: { c: 2, ram: 4, disk: 10, official: false, bundled: true }, com: { c: 2, ram: 4, disk: 10, official: false } },
      { max: 1000, name: "100–1,000", /* [ESTIMATE] */ as: { c: 2, ram: 4, disk: 40, official: false }, db: { c: 2, ram: 4, disk: 20, official: false }, com: { c: 4, ram: 4, disk: 80, official: false } },
      { max: 5000, name: "1,001–5,000", /* [ESTIMATE] */ as: { c: 4, ram: 4, disk: 100, official: false }, db: { c: 2, ram: 8, disk: 50, official: false }, com: { c: 4, ram: 8, disk: 150, official: false } },
      { max: 10000, name: "5,001–10,000", /* [ESTIMATE] */ as: { c: 4, ram: 8, disk: 150, official: false }, db: { c: 4, ram: 8, disk: 100, official: false }, com: { c: 8, ram: 8, disk: 300, official: false } },
      { max: 50000, name: "10,001–50,000", /* [OFFICIAL 92567] */ as: { c: 4, ghz: 2.5, ram: 8, disk: 300, diskKind: "RAID", iops: 0, official: true }, db: { c: 4, ram: 16, disk: 200, diskKind: "SATA RAID", official: true }, com: { c: 8, ram: 16, disk: 500, diskKind: "SATA RAID", official: true } },
      { max: 100000, name: "50,001–100,000", as: { c: 8, ghz: 2.13, ghzRec: 2.5, ram: 8, disk: 1024, diskKind: "RAID", official: true }, /* [OFFICIAL 92567] */ db: { c: 8, ram: 26, disk: 500, diskKind: "SATA RAID", official: true }, /* [OFFICIAL 92567] */ com: { c: 12, ram: 24, disk: 1024, official: false } /* [ESTIMATE] */ }
    ],
    alerts: {
      sqlExpress: "SQL Server Express is limited to a single Administration Server with fewer than 10,000 devices — use SQL Server Standard or Enterprise.",
      dps: "Distribution points recommended. Per network segment with more than 300 devices: acceptable count = {acc}, recommended = {rec} (dedicated servers); workstation DPs: {ws}, minimum 3.",
      aio: "Combined-host requirements grow steeply at this scale — Distributed architecture (separate DBMS host) is recommended.",
      hierarchy: "Above 100,000 devices Kaspersky recommends a hierarchy with secondary Administration Servers."
    }
  },

  /* ------------------------------------------------------------------ LINUX */
  linux: {
    label: "KSC for Linux (17)",
    cap: 50000,
    defaultGhz: 2.5,
    mount: "Data in /var/opt/kaspersky/klnagent_srv; EXT4 recommended.",
    iops: "150+ IOPS for the Administration Server; 300+ IOPS on a combined host.",
    software: "Debian 12/13 · Ubuntu 22.04/24.04/26.04 · RHEL 7.2–10.1 · SLES 12.5–15.7 · CentOS Stream 9/10 · Oracle Linux 7.3–9.6 · ALT 10/11 (+ others)",
    notes: {
      asMin: "Minimum 2 cores at 2.5 GHz, 6 GB RAM, 10 GB disk.",
      swap: "Swap is mandatory and must be at least 1.5 × RAM.",
      ext4: "EXT4 recommended for the data volume.",
      kes: "If KES is co-installed on the Administration Server add 1.5 GB RAM, 15% CPU and 300 IOPS.",
      dbData: "Database ≈ 100 GB plus ≈ 200 GB transaction log at scale."
    },
    dbms: {
      engine: "PostgreSQL 15–18",
      port: "5432",
      portLabel: "PostgreSQL / Postgres Pro",
      versions: "PostgreSQL 15–18 (recommended, tested configurations) · Postgres Pro 15–18 · MariaDB 10.11/11.4/11.8/12.3 · MySQL 8.0/8.4",
      alts: "Per KSC 17 DBMS guidance: MySQL and MariaDB below 20,000 devices; PostgreSQL, Postgres Pro and Tantor below 50,000.",
      over20k: "MariaDB and MySQL are not recommended above 20,000 devices — use PostgreSQL."
    },
    web: {
      c: 2, ghz: 2.5, ram: 4, disk: 40, official: true,
      os: "Debian 12/13 · Ubuntu 22.04/24.04/26.04 · RHEL 7.2–10.1 · SLES 12.5–15.7 (+ others)",
      mount: "Data in /var/opt/kaspersky.",
      browser: "Minimum 1366×768; modern browser with TLS support."
    },
    /* [OFFICIAL 92567 v17] anchor rows; <100 and 1,001–5,000 rows are [ESTIMATE] */
    tiers: [
      { max: 100, name: "< 100", as: { c: 2, ram: 6, disk: 10, iops: 150, official: true }, db: { c: 2, ram: 4, disk: 20, iops: 150, official: true }, com: { c: 4, ram: 8, disk: 30, iops: 300, official: false } },
      { max: 1000, name: "100–1,000", as: { c: 2, ram: 6, disk: 10, iops: 150, official: true }, db: { c: 2, ram: 4, disk: 20, iops: 150, official: true }, com: { c: 4, ram: 10, disk: 30, iops: 300, official: true } },
      { max: 5000, name: "1,001–5,000", as: { c: 2, ram: 6, disk: 60, iops: 150, official: false }, db: { c: 4, ram: 8, disk: 100, iops: 150, official: false }, com: { c: 4, ram: 14, disk: 150, iops: 300, official: false } },
      { max: 10000, name: "5,001–10,000", /* [OFFICIAL 92567 v17] */ as: { c: 4, cr: 6, ram: 8, disk: 100, iops: 150, official: true }, db: { c: 6, ram: 10, disk: 200, iops: 150, official: true }, com: { c: 8, cr: 14, ram: 18, disk: 300, iops: 300, official: true } },
      { max: 30000, name: "10,001–30,000", /* [OFFICIAL 92567 v17] */ as: { c: 6, cr: 8, ram: 12, disk: 200, iops: 150, official: true }, db: { c: 12, ram: 22, disk: 250, iops: 150, official: true }, com: { c: 16, cr: 20, ram: 34, disk: 450, iops: 300, official: true } },
      { max: 50000, name: "30,001–50,000", /* [OFFICIAL 92567 v17] */ as: { c: 8, cr: 12, ram: 16, disk: 300, iops: 150, official: true }, db: { c: 16, ram: 32, disk: 300, iops: 150, official: true }, com: { c: 24, cr: 28, ram: 48, disk: 600, iops: 300, official: true } }
    ],
    alerts: {
      dps: "Distribution points recommended. Per network segment with more than 300 devices: acceptable count = {acc}, recommended = {rec} (dedicated servers); workstation DPs: {ws}, minimum 3.",
      aio: "Combined-host requirements grow steeply at this scale — Distributed architecture (separate DBMS host) is recommended.",
      hierarchy: "Above 50,000 devices Kaspersky recommends a hierarchy with secondary Administration Servers."
    }
  },

  /* ------------------------------------------------------------------- PORTS
     group = visual section; winOnly rows are skipped on Linux; dbms rows are
     resolved from the recommended engine. */
  ports: {
    core: [
      { port: "13000", proto: "TCP (TLS)", purpose: "Network Agents and secondary Administration Servers connect to the Administration Server" },
      { port: "13000", proto: "UDP", purpose: "Device power-off information from Network Agents" },
      { port: "14000", proto: "TCP", purpose: "Network Agents, non-TLS fallback (13000 with TLS recommended)" },
      { port: "15000", proto: "UDP", purpose: "Network Agent management signals on managed devices" },
      { port: "8060", proto: "TCP", purpose: "Published installation packages (optional; 8061 TCP with TLS preferred)" }
    ],
    winConsole: [
      { port: "13291", proto: "TCP (TLS)", purpose: "Administration Console (MMC) to the Administration Server", winOnly: true }
    ],
    web: [
      { port: "8080", proto: "TCP (TLS)", purpose: "Browser to the Web Console Server" },
      { port: "13299", proto: "TCP (TLS)", purpose: "Web Console to the Administration Server (also OpenAPI)" }
    ],
    webLinux: [
      { port: "4444", proto: "TCP (HTTPS)", purpose: "IAM OpenID Connect token exchange", linuxOnly: true },
      { port: "9050", proto: "TCP (HTTPS)", purpose: "IAM to the Administration Server", linuxOnly: true }
    ],
    webLocal: { port: "2001, 1329, 2003, 2005, 4222, 8222, 8200", proto: "TCP", purpose: "Internal services, localhost on the Web Console host only", linuxOnly: true },
    dbms: {
      win: { port: "1433", proto: "TCP", purpose: "Microsoft SQL Server" },
      linux: { port: "5432", proto: "TCP", purpose: "PostgreSQL / Postgres Pro" }
    },
    optional: [
      { port: "17000", proto: "TCP (TLS)", purpose: "Activation proxy" },
      { port: "19170", proto: "TCP (TLS)", purpose: "Remote RDP tunneling through Web Console" },
      { port: "15001", proto: "UDP", purpose: "Multicast from distribution points" },
      { port: "161", proto: "TCP/UDP", purpose: "SNMP device discovery", winOnly: true },
      { port: "389, 636", proto: "TCP/UDP", purpose: "LDAP domain polling" },
      { port: "22", proto: "TCP", purpose: "SSH remote install to Linux client devices" }
    ],
    note: "Open only what your deployment uses. TLS rows expect certificates issued for the KSC host."
  }
};