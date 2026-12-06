/*
* KSC sizing data — the single file to edit when Kaspersky requirements change.
* Tags: [OFFICIAL <doc-id>] = transcribed; [ESTIMATE — interpolated] = derived.
* docs: 255791 Admin Server reqs, 255792 Web Console reqs, 92567 sizing tests,
* 92403 DBMS selection, 154282 distribution points, 158830 ports.
* Role fields: c cores, cr rec cores, ghz clock, ram GB, disk GB (1024 = 1 TB),
* diskKind RAID label, iops minimum, official false = est. badge,
* bundled = DBMS on the AS itself. User-visible strings are {en,id} objects.
*/
window.KSC_DATA = {
meta: {
product: "KSC Sizing Calculator",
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
/* static UI strings; id overrides en, missing keys fall back to en */
i18n: {
en: {
platform: "Platform", devices: "Managed devices", unit: "devices",
win: "KSC for Windows", linux: "KSC for Linux",
winMeta: "15.1 · Web Console required", linuxMeta: "17 · Web Console only", version: "KSC version",
devHint: "Slider steps of 100 below 2,000, then 1,000.",
arch: "Architecture", dist: "Distributed — dedicated roles", aio: "All-in-One — single host",
comp: "Components", webNote: "Web Console is required on both Windows and Linux.",
pmva: "Patch Management & Vulnerability Assessment",
pmvaNote: "SQL Server Express (10 GB max database size) cannot be used if Patch Management is enabled later.",
repo: "Local update repository",
repoNote: "Adds disk space on the Administration Server. Figure marked as estimate.",
hint: "Estimates are marked est. in results.",
results: "Recommended sizing", copy: "Copy Summary", print: "Print / Save as PDF", copied: "Copied", printBlocked: "Print blocked — press \u2318/Ctrl+P",
ports: "Firewall ports", hostPorts: "Inter-host ports",
sources: "Official sources", refs: "More references",
disc: "Figures marked est. are interpolated between official Kaspersky anchors. Confirm against the official documentation for your version before purchase.",
supportUntil: "Full support until", supportEnd: "End of support", fullEnded: "Full support ended",
docs: "Official docs →", st_latest: "Latest recommended", st_supported: "Supported (legacy)",
st_eos: "Legacy — end of support", tag_latest: "latest", tag_supported: "supported", tag_eos: "legacy",
cores: "cores", rec: "rec.", engine: "Engine", dbms: "DBMS", host: "Host",
webConsole: "Web Console", updateRepo: "Update repository",
admin: "Administration Server", dbHost: "DBMS host", webHost: "Web Console Server",
admConsole: "Administration Console", optional: "Optional / conditional",
iamLabel: "Web Console — IAM", webLocalLabel: "Web Console — localhost only",
placement: "Component placement", sep: "Separate dedicated server", co: "Co-located on Admin Server",
recTag: "recommended for > 1,000 devices",
route: "Route", port: "Port", proto: "Protocol", purpose: "Purpose",
warnings: "Warnings", doc: "Kaspersky doc",
mandatory: "mandatory", enabled: "enabled", disabled: "disabled", pmvaShort: "Patch Management & VA",
gen: "Generated with the KSC Sizing Calculator — verify against official Kaspersky docs:",
capNote: "Capped at {n} devices for this platform.", localRepo: "local repository",
clients: "Client devices", browserLabel: "Browser", dpLabel: "Update repository / distribution point",
dpNote: "Client device ports from the ports table above apply.",
repoCardNote: "Repository disk is an estimate; see the distribution points doc.",
repoDisk: "≈ 50–100 GB", repoAdd: "Local update & installation package repository adds ≈ 50–100 GB extra disk on the host (estimate).",
cpu: "CPU", ram: "RAM", disk: "Disk", swap: "Swap", iops: "IOPS", notesLabel: "Notes", est: "est.",
mdTitle: "KSC Sizing Summary", mdSupport: "Support", mdArch: "Architecture", mdComp: "Components",
distMeta: "Admin Server + separate DBMS host", aioMeta: "Admin Server + DBMS + Web Console on one host",
combinedHost: "combined host", required: "required", webHost: "Web Console Server", swap: "Swap",
themeToLight: "Switch to light theme", themeToDark: "Switch to dark theme"
},
id: {
devices: "Perangkat terkelola", unit: "perangkat",
win: "KSC untuk Windows", linux: "KSC untuk Linux", winMeta: "15.1 · Web Console wajib", linuxMeta: "17 · hanya Web Console",
version: "Versi KSC", devHint: "Langkah slider 100 di bawah 2.000, lalu 1.000.",
arch: "Arsitektur", dist: "Terdistribusi — peran khusus", aio: "All-in-One — satu host",
comp: "Komponen", webNote: "Web Console wajib di Windows maupun Linux.",
pmva: "Aktifkan Patch Management & Vulnerability Assessment",
pmvaNote: "SQL Server Express (maks. ukuran database 10 GB) tidak dapat digunakan jika Patch Management diaktifkan nanti.",
repo: "Repositori pembaruan & paket instalasi lokal",
repoNote: "Menambah ruang disk di Server Administrasi. Angka ditandai sebagai taksiran.",
hint: "Perkiraan ditandai est. di hasil.",
results: "Rekomendasi sizing", copy: "Salin Ringkasan", print: "Cetak / Simpan PDF", copied: "Tersalin", printBlocked: "Cetak terblokir — tekan \u2318/Ctrl+P",
ports: "Port firewall", hostPorts: "Port antar-host",
sources: "Sumber resmi", refs: "Referensi lainnya",
disc: "Angka bertanda est. diinterpolasi dari titik acuan resmi Kaspersky. Konfirmasikan ke dokumentasi resmi untuk versi Anda sebelum pembelian.",
supportUntil: "Dukungan penuh hingga", supportEnd: "Akhir dukungan", fullEnded: "Dukungan penuh berakhir",
docs: "Dokumen resmi →", st_latest: "Terbaru — direkomendasikan", st_supported: "Didukung (versi lama)",
st_eos: "Versi lama — dukungan berakhir", tag_latest: "terbaru", tag_supported: "didukung", tag_eos: "versi lama",
cores: "inti", rec: "rek.", engine: "Mesin", host: "Host", updateRepo: "Repositori pembaruan",
admin: "Server Administrasi", dbHost: "Host DBMS",
admConsole: "Konsol Administrasi", optional: "Opsional / bersyarat",
webLocalLabel: "Web Console — hanya localhost",
placement: "Penempatan komponen", sep: "Server khusus terpisah", co: "Satu host dengan Server Administrasi",
recTag: "direkomendasikan untuk > 1.000 perangkat",
route: "Rute", proto: "Protokol", purpose: "Tujuan", warnings: "Peringatan", doc: "Dokumen Kaspersky",
mandatory: "wajib", enabled: "aktif", disabled: "nonaktif", pmvaShort: "Patch Management & VA",
gen: "Dibuat dengan KSC Sizing Calculator — verifikasi ke dokumentasi resmi Kaspersky:",
capNote: "Dibatasi {n} perangkat untuk platform ini.", localRepo: "repositori lokal",
clients: "Perangkat klien", browserLabel: "Peramban", dpLabel: "Repositori pembaruan / distribution point",
dpNote: "Port perangkat klien pada tabel di atas berlaku.",
repoCardNote: "Disk repositori adalah taksiran; lihat dokumen distribution point.",
repoAdd: "Repositori pembaruan & paket instalasi lokal menambah ≈ 50–100 GB disk pada host (taksiran).",
notesLabel: "Catatan", est: "est.", mdTitle: "Ringkasan Sizing KSC", mdSupport: "Dukungan", mdArch: "Arsitektur", mdComp: "Komponen",
distMeta: "Server Administrasi + host DBMS terpisah", aioMeta: "Server Administrasi + DBMS + Web Console di satu host",
combinedHost: "host gabungan", required: "wajib", webHost: "Web Console Server",
themeToLight: "Ganti ke tema terang", themeToDark: "Ganti ke tema gelap"
}
},
/* ------------------------------------------------- VERSIONS [OFFICIAL lifecycle] */
versions: {
legacyNote: {
en: "Sizing matrix shown is from the latest supported release (KSC Linux 17 / KSC Windows 15.1) — check the linked docs for your version.",
id: "Matriks sizing berasal dari rilis terbaru yang didukung (KSC Linux 17 / KSC Windows 15.1) — periksa dokumen tertaut untuk versi Anda."
},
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
{ label: { en: "< 100", id: "< 100" }, value: 50 },
{ label: { en: "100–1,000", id: "100 – 1.000" }, value: 500 },
{ label: { en: "1,001–5,000", id: "1.001 – 5.000" }, value: 2500 },
{ label: { en: "5,001–10,000", id: "5.001 – 10.000" }, value: 7500 },
{ label: { en: "> 10,000", id: "> 10.000" }, value: 20000 }
],
/* ---------------------------------------------------------------- WINDOWS */
win: {
cap: 100000,
defaultGhz: 2.5,
mount: { en: "Local data volume on the Administration Server; RAID recommended.", id: "Volume data lokal di Server Administrasi; RAID direkomendasikan." },
iops: { en: "RAID recommended for the data volume.", id: "RAID direkomendasikan untuk volume data." },
notes: {
asMin: { en: "Minimum 1.4 GHz CPU, 4 GB RAM, 10 GB disk.", id: "Minimum CPU 1,4 GHz, RAM 4 GB, disk 10 GB." },
vpm: { en: "Use 100 GB disk when Vulnerability & Patch Management is enabled.", id: "Gunakan disk 100 GB saat Vulnerability & Patch Management aktif." },
sync: { en: "Synchronization interval: 15 min at 10,000 devices, 150 min at 100,000.", id: "Interval sinkronisasi: 15 menit pada 10.000 perangkat, 150 menit pada 100.000." },
dbData: { en: "Database ≈ 100 GB plus ≈ 200 GB transaction log at scale.", id: "Basis data ≈ 100 GB plus ≈ 200 GB log transaksi pada skala." },
remoteDb: { en: "Remote SQL Server requires the same Windows domain or a two-way trust.", id: "SQL Server jarak jauh memerlukan domain Windows yang sama atau trust dua arah." },
osLegacy: { en: "Windows Server 2012 R2 is end of life and cannot run a modern browser — not supported.", id: "Windows Server 2012 R2 sudah End of Life dan tidak dapat menjalankan peramban modern — tidak didukung." }
},
dbms: {
low: { en: "SQL Server Express (local, free)", id: "SQL Server Express (lokal, gratis)" },
high: { en: "SQL Server Standard / Enterprise", id: "SQL Server Standard / Enterprise" },
pmvaEngine: { en: "SQL Server Standard / Enterprise (or PostgreSQL / MariaDB)", id: "SQL Server Standard / Enterprise (atau PostgreSQL / MariaDB)" },
threshold: 10000, port: "1433",
versions: { en: "SQL Server 2016+ (2017/2019/2022/2025) · MySQL 8.0.20+ < 50,000 · MariaDB 11.4/11.8/12.3 < 20,000 · PostgreSQL 15.x / Postgres Pro 16–18 < 50,000", id: "SQL Server 2016+ (2017/2019/2022/2025) · MySQL 8.0.20+ < 50.000 · MariaDB 11.4/11.8/12.3 < 20.000 · PostgreSQL 15.x / Postgres Pro 16–18 < 50.000" },
alts: { en: "Alternatives: MySQL and PostgreSQL below 50,000 devices; MariaDB below 20,000.", id: "Alternatif: MySQL dan PostgreSQL di bawah 50.000 perangkat; MariaDB di bawah 20.000." },
},
web: {
c: 4, ghz: 2.5, ram: 8, disk: 40, iops: 150, official: true,
os: { en: "Windows Server 2016 / 2019 / 2022 / 2025", id: "Windows Server 2016 / 2019 / 2022 / 2025" },
mount: { en: "Data on the Web Console host.", id: "Data di host Web Console." },
browser: { en: "Minimum 1366×768; modern browser with TLS support.", id: "Minimum 1366×768; peramban modern dengan dukungan TLS." }
},
/* [OFFICIAL 92567 + 255791] anchors; [ESTIMATE] fill between */
tiers: [
{ max: 100, name: "< 100", as: { c: 2, ram: 4, disk: 10, iops: 0, official: false }, db: { c: 2, ram: 4, disk: 10, official: false, bundled: true }, com: { c: 2, ram: 4, disk: 10, official: false } },
{ max: 1000, name: "100–1,000", as: { c: 2, ram: 4, disk: 40, official: false }, db: { c: 2, ram: 4, disk: 20, official: false }, com: { c: 4, ram: 4, disk: 80, official: false } },
{ max: 5000, name: "1,001–5,000", as: { c: 4, ram: 4, disk: 100, official: false }, db: { c: 2, ram: 8, disk: 50, official: false }, com: { c: 4, ram: 8, disk: 150, official: false } },
{ max: 10000, name: "5,001–10,000", as: { c: 4, ram: 8, disk: 150, official: false }, db: { c: 4, ram: 8, disk: 100, official: false }, com: { c: 8, ram: 8, disk: 300, official: false } },
{ max: 50000, name: "10,001–50,000", as: { c: 4, ghz: 2.5, ram: 8, disk: 300, diskKind: "RAID", iops: 0, official: true }, db: { c: 4, ram: 16, disk: 200, diskKind: "SATA RAID", official: true }, com: { c: 8, ram: 16, disk: 500, diskKind: "SATA RAID", official: true } },
{ max: 100000, name: "50,001–100,000", as: { c: 8, ghz: 2.13, ghzRec: 2.5, ram: 8, disk: 1024, diskKind: "RAID", official: true }, db: { c: 8, ram: 26, disk: 500, diskKind: "SATA RAID", official: true }, com: { c: 12, ram: 24, disk: 1024, official: false } }
],
alerts: {
sqlExpress: {
en: "SQL Server Express is limited to a single Administration Server with fewer than 10,000 devices — use SQL Server Standard or Enterprise.",
id: "SQL Server Express terbatas pada satu Server Administrasi dengan kurang dari 10.000 perangkat — gunakan SQL Server Standard atau Enterprise."
},
pmva: {
en: "Patch Management & Vulnerability Assessment generates large metadata volumes that quickly exceed SQL Server Express's 10 GB database size limit.",
id: "Patch Management & Vulnerability Assessment menghasilkan volume metadata besar yang dengan cepat melampaui batas ukuran database 10 GB SQL Server Express."
},
win2012: {
en: "Windows Server 2012 R2 is strongly discouraged / unsupported for modern deployments — it has reached End of Life and cannot run modern versions of Google Chrome or Mozilla Firefox required for the mandatory KSC Web Console. Use Windows Server 2016, 2019, 2022, or 2025.",
id: "Windows Server 2012 R2 sangat tidak disarankan / tidak didukung untuk deployment modern — sudah End of Life dan tidak dapat menjalankan Google Chrome atau Mozilla Firefox versi modern yang dibutuhkan KSC Web Console wajib. Gunakan Windows Server 2016, 2019, 2022, atau 2025."
},
dps: {
en: "Distribution points recommended. Per network segment with more than 300 devices: acceptable count = {acc}, recommended = {rec} (dedicated servers); workstation DPs: {ws}, minimum 3.",
id: "Distribution point direkomendasikan. Per segmen jaringan dengan lebih dari 300 perangkat: jumlah layak = {acc}, direkomendasikan = {rec} (server khusus); DP workstation: {ws}, minimum 3."
},
aio: {
en: "Combined-host requirements grow steeply at this scale — Distributed architecture (separate DBMS host) is recommended.",
id: "Kebutuhan host gabungan naik tajam pada skala ini — arsitektur Terdistribusi (host DBMS terpisah) direkomendasikan."
},
hierarchy: {
en: "Above 100,000 devices Kaspersky recommends a hierarchy with secondary Administration Servers.",
id: "Di atas 100.000 perangkat Kaspersky merekomendasikan hierarki dengan Server Administrasi sekunder."
}
}
},
/* ------------------------------------------------------------------ LINUX */
linux: {
cap: 50000,
defaultGhz: 2.5,
mount: { en: "Data in /var/opt/kaspersky/klnagent_srv; EXT4 recommended.", id: "Data di /var/opt/kaspersky/klnagent_srv; EXT4 direkomendasikan." },
iops: { en: "150+ IOPS for the Administration Server; 300+ IOPS on a combined host.", id: "150+ IOPS untuk Server Administrasi; 300+ IOPS pada host gabungan." },
notes: {
kes: { en: "If KES is co-installed on the Administration Server add 1.5 GB RAM, 15% CPU and 300 IOPS.", id: "Jika KES dipasang bersama di Server Administrasi tambahkan 1,5 GB RAM, 15% CPU dan 300 IOPS." },
dbData: { en: "Database ≈ 100 GB plus ≈ 200 GB transaction log at scale.", id: "Basis data ≈ 100 GB plus ≈ 200 GB log transaksi pada skala." }
},
dbms: {
engine: "PostgreSQL 15–18", port: "5432",
versions: { en: "PostgreSQL 15–18 (recommended, tested configurations) · Postgres Pro 15–18 · MariaDB 10.11/11.4/11.8/12.3 · MySQL 8.0/8.4", id: "PostgreSQL 15–18 (direkomendasikan, konfigurasi teruji) · Postgres Pro 15–18 · MariaDB 10.11/11.4/11.8/12.3 · MySQL 8.0/8.4" },
alts: { en: "Per KSC 17 DBMS guidance: MySQL and MariaDB below 20,000 devices; PostgreSQL, Postgres Pro and Tantor below 50,000.", id: "Panduan DBMS KSC 17: MySQL dan MariaDB di bawah 20.000 perangkat; PostgreSQL, Postgres Pro dan Tantor di bawah 50.000." },
over20k: { en: "MariaDB and MySQL are not recommended above 20,000 devices — use PostgreSQL.", id: "MariaDB dan MySQL tidak direkomendasikan di atas 20.000 perangkat — gunakan PostgreSQL." }
},
web: {
c: 2, ghz: 2.5, ram: 4, disk: 40, iops: 150, official: true,
os: { en: "Debian 12/13 · Ubuntu 22.04/24.04/26.04 · RHEL 7.2–10.1 · SLES 12.5–15.7 (+ others)", id: "Debian 12/13 · Ubuntu 22.04/24.04/26.04 · RHEL 7.2–10.1 · SLES 12.5–15.7 (+ lainnya)" },
mount: { en: "Data in /var/opt/kaspersky.", id: "Data di /var/opt/kaspersky." },
browser: { en: "Minimum 1366×768; modern browser with TLS support.", id: "Minimum 1366×768; peramban modern dengan dukungan TLS." }
},
/* [OFFICIAL 92567 v17]; <100 and 1,001–5,000 rows [ESTIMATE] */
tiers: [
{ max: 100, name: "< 100", as: { c: 2, ram: 6, disk: 10, iops: 150, official: true }, db: { c: 2, ram: 4, disk: 20, iops: 150, official: true }, com: { c: 4, ram: 8, disk: 30, iops: 300, official: false } },
{ max: 1000, name: "100–1,000", as: { c: 2, ram: 6, disk: 10, iops: 150, official: true }, db: { c: 2, ram: 4, disk: 20, iops: 150, official: true }, com: { c: 4, ram: 10, disk: 30, iops: 300, official: true } },
{ max: 5000, name: "1,001–5,000", as: { c: 2, ram: 6, disk: 60, iops: 150, official: false }, db: { c: 4, ram: 8, disk: 100, iops: 150, official: false }, com: { c: 4, ram: 14, disk: 150, iops: 300, official: false } },
{ max: 10000, name: "5,001–10,000", as: { c: 4, cr: 6, ram: 8, disk: 100, iops: 150, official: true }, db: { c: 6, ram: 10, disk: 200, iops: 150, official: true }, com: { c: 8, cr: 14, ram: 18, disk: 300, iops: 300, official: true } },
{ max: 30000, name: "10,001–30,000", as: { c: 6, cr: 8, ram: 12, disk: 200, iops: 150, official: true }, db: { c: 12, ram: 22, disk: 250, iops: 150, official: true }, com: { c: 16, cr: 20, ram: 34, disk: 450, iops: 300, official: true } },
{ max: 50000, name: "30,001–50,000", as: { c: 8, cr: 12, ram: 16, disk: 300, iops: 150, official: true }, db: { c: 16, ram: 32, disk: 300, iops: 150, official: true }, com: { c: 24, cr: 28, ram: 48, disk: 600, iops: 300, official: true } }
],
alerts: {
dps: {
en: "Distribution points recommended. Per network segment with more than 300 devices: acceptable count = {acc}, recommended = {rec} (dedicated servers); workstation DPs: {ws}, minimum 3.",
id: "Distribution point direkomendasikan. Per segmen jaringan dengan lebih dari 300 perangkat: jumlah layak = {acc}, direkomendasikan = {rec} (server khusus); DP workstation: {ws}, minimum 3."
},
aio: {
en: "Combined-host requirements grow steeply at this scale — Distributed architecture (separate DBMS host) is recommended.",
id: "Kebutuhan host gabungan naik tajam pada skala ini — arsitektur Terdistribusi (host DBMS terpisah) direkomendasikan."
},
hierarchy: {
en: "Above 50,000 devices Kaspersky recommends a hierarchy with secondary Administration Servers.",
id: "Di atas 50.000 perangkat Kaspersky merekomendasikan hierarki dengan Server Administrasi sekunder."
}
}
},
/* ------------------------------------------------------------------ PORTS
dbms rows resolved from the recommended engine; repo card is an estimate. */
ports: {
core: [
{ port: "13000", proto: "TCP (TLS)", purpose: { en: "Network Agents and secondary Administration Servers connect to the Administration Server", id: "Network Agent dan Server Administrasi sekunder terhubung ke Server Administrasi" } },
{ port: "13000", proto: "UDP", purpose: { en: "Device power-off information from Network Agents", id: "Info daya mati perangkat dari Network Agent" } },
{ port: "14000", proto: "TCP", purpose: { en: "Network Agents, non-TLS fallback (13000 with TLS recommended)", id: "Network Agent, fallback non-TLS (13000 dengan TLS direkomendasikan)" } },
{ port: "15000", proto: "UDP", purpose: { en: "Network Agent management signals on managed devices", id: "Sinyal manajemen Network Agent di perangkat terkelola" } },
{ port: "8060", proto: "TCP", purpose: { en: "Published installation packages (optional; 8061 TCP with TLS preferred)", id: "Paket instalasi terbit (opsional; 8061 TCP dengan TLS lebih disarankan)" } }
],
winConsole: [
{ port: "13291", proto: "TCP (TLS)", purpose: { en: "Administration Console (MMC) to the Administration Server", id: "Konsol Administrasi (MMC) ke Server Administrasi" }, winOnly: true }
],
web: [
{ port: "8080", proto: "TCP (TLS)", purpose: { en: "Browser to the Web Console Server", id: "Peramban ke Web Console Server" } },
{ port: "13299", proto: "TCP (TLS)", purpose: { en: "Web Console to the Administration Server (also OpenAPI)", id: "Web Console ke Server Administrasi (juga OpenAPI)" } }
],
webLinux: [
{ port: "4444", proto: "TCP (HTTPS)", purpose: { en: "IAM OpenID Connect token exchange", id: "Pertukaran token IAM OpenID Connect" }, linuxOnly: true },
{ port: "9050", proto: "TCP (HTTPS)", purpose: { en: "IAM to the Administration Server", id: "IAM ke Server Administrasi" }, linuxOnly: true }
],
webLocal: { port: "2001, 1329, 2003, 2005, 4222, 8222, 8200", proto: "TCP", purpose: { en: "Internal services, localhost on the Web Console host only", id: "Layanan internal, localhost di host Web Console saja" }, linuxOnly: true },
dbms: {
win: { port: "1433", proto: "TCP", purpose: { en: "Microsoft SQL Server", id: "Microsoft SQL Server" } },
linux: { port: "5432", proto: "TCP", purpose: { en: "PostgreSQL / Postgres Pro", id: "PostgreSQL / Postgres Pro" } },
mysql: { port: "3306", proto: "TCP", purpose: { en: "MySQL / MariaDB", id: "MySQL / MariaDB" } }
},
optional: [
{ port: "17000", proto: "TCP (TLS)", purpose: { en: "Activation proxy", id: "Proxy aktivasi" } },
{ port: "19170", proto: "TCP (TLS)", purpose: { en: "Remote RDP tunneling through Web Console", id: "Tunneling RDP jarak jauh via Web Console" } },
{ port: "15001", proto: "UDP", purpose: { en: "Multicast from distribution points", id: "Multicast dari distribution point" } },
{ port: "161", proto: "TCP/UDP", purpose: { en: "SNMP device discovery", id: "Penemuan perangkat SNMP" }, winOnly: true },
{ port: "389, 636", proto: "TCP/UDP", purpose: { en: "LDAP domain polling", id: "Polling domain LDAP" } },
{ port: "22", proto: "TCP", purpose: { en: "SSH remote install to Linux client devices", id: "Instalasi jarak jauh SSH ke perangkat klien Linux" } }
]
}
};