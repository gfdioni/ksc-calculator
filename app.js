(function () {
	'use strict';
	const doc = document, D = window.KSC_DATA;
	const $ = (id) => doc.getElementById(id);
	const qa = (sel) => doc.querySelectorAll(sel);
	const on = (sel, ev, fn) => qa(sel).forEach((node) => node.addEventListener(ev, fn));
	let LANG = 'id';
	try { if (localStorage.getItem('ksc-lang') === 'en') LANG = 'en'; } catch (e) {}
	const st = {
		platform: 'win', devices: 2500, arch: 'dist', pmva: false, repo: false,
		place: { db: false, wc: false, repo: true }, versions: { win: '15.1', linux: '17' }
	};
	const STEPS = (() => {
		const out = [1, 10, 25, 50, 75];
		for (let n = 100; n < 2000; n += 100) out.push(n);
		for (let n = 2000; n <= 100000; n += 1000) out.push(n);
		return out;
	})();
	function el(tag, cls, text) {
		const node = doc.createElement(tag);
		if (cls) node.className = cls;
		if (text != null) node.textContent = text;
		return node;
	}
	const td = (text) => el('td', null, text);
	function t(key) {
		const dict = D.i18n;
		return (dict[LANG] && dict[LANG][key]) || dict.en[key] || key;
	}
	const dv = (v) => (v && typeof v === 'object' ? v[LANG] || v.en : v);
	const num = (n) => `${n.toLocaleString(LANG === 'id' ? 'id-ID' : 'en-US')}`;
	const gib = (g) => (g >= 1024 ? `${g / 1024} TB` : `${g} GB`);
	const rules = () => D[st.platform];
	const isWin = () => st.platform === 'win';
	const kv = (k, v, official, unit, wide) => ({ k, v, official, unit, wide });
	const currentVersion = () => {
		const defs = D.versions[st.platform];
		return defs.list.find((x) => x.v === st.versions[st.platform]) || defs.list[0];
	};
	const versionLabel = () => `${D.versions[st.platform].short} ${currentVersion().v} (${t('tag_' + currentVersion().st)})`;
	function nearestStep(value) {
		let lo = 0, hi = STEPS.length - 1;
		while (lo < hi) {
			const mid = (lo + hi) >> 1;
			if (STEPS[mid] < value) lo = mid + 1; else hi = mid;
		}
		if (lo > 0 && Math.abs(STEPS[lo - 1] - value) < Math.abs(STEPS[lo] - value)) lo--;
		return lo;
	}
	function engine() {
		const db = rules().dbms;
		if (!isWin()) return db.engine;
		if (st.pmva) return dv(db.pmvaEngine);
		return dv(st.devices < db.threshold ? db.low : db.high);
	}
	function cores(spec, r) {
		let out = spec.c + (spec.cr ? ' (' + spec.cr + ' ' + t('rec') + ')' : '') + ' ' + t('cores');
		const ghz = spec.ghz || r.defaultGhz;
		if (ghz) out += ' @ ' + ghz + ' GHz';
		if (spec.ghzRec) out += ' (' + spec.ghzRec + ' GHz ' + t('rec') + ')';
		return out;
	}
	// shortcut: linear IOPS sum across co-located roles, refine with measured workloads.
	const combine = (a, b) => ({ c: a.c + b.c, cr: a.cr, ram: a.ram + b.ram, disk: a.disk + b.disk, iops: (a.iops || 0) + (b.iops || 0), ghz: a.ghz, ghzRec: a.ghzRec, diskKind: a.diskKind, official: false });
	function row(k, v, official, unit, wide) {
		const line = el('div', 'row'), dd = el('dd', wide ? 'wide' : null, v);
		line.appendChild(el('dt', null, k));
		if (unit) dd.appendChild(el('span', 'unit', unit));
		if (official === false) dd.appendChild(el('span', 'est', t('est')));
		line.appendChild(dd);
		return line;
	}
	function card(title, tag) {
		const node = el('article', 'card'), head = el('h3');
		head.appendChild(el('span', null, title));
		if (tag) head.appendChild(el('span', 'tag', tag));
		node.appendChild(head);
		return node;
	}
	const warn = (text, src, danger) => ({ text, src, danger: !!danger });
	function buildAlerts(r) {
		const out = [], n = st.devices;
		if (isWin()) {
			out.push(warn(dv(D.win.alerts.win2012), '96255'));
			if (st.pmva) out.push(warn(dv(D.win.alerts.pmva), '92403'));
			else if (n >= 10000) out.push(warn(dv(D.win.alerts.sqlExpress), '92403', true));
		}
		if (n > 10000) {
			const acc = Math.floor(n / 10000) + 1, rec = Math.floor(n / 5000) + 2, ws = Math.max(3, Math.floor(n / 300) + 1);
			out.push(warn(dv(r.alerts.dps).replace('{acc}', num(acc)).replace('{rec}', num(rec)).replace('{ws}', num(ws)), '154282'));
		}
		if (st.arch === 'aio' && ((!isWin() && n > 30000) || (isWin() && n > 10000))) out.push(warn(dv(r.alerts.aio), '92567'));
		if ((!isWin() && n > 50000) || (isWin() && n > 100000)) out.push(warn(dv(r.alerts.hierarchy), '92567', true));
		return out;
	}
	function pmDisk() { const d = D.pmva.disk; return (d.find((x) => st.devices <= x.max) || d[d.length - 1]).gb; }
	function pmRam() { return st.devices < D.pmva.ramThreshold ? D.pmva.ramLow : D.pmva.ramHigh; }
	function pmBadge(disk, ram) {
		if (!st.pmva) return '';
		const extra = [];
		if (ram) extra.push(`+${ram} GB RAM`, `+${D.pmva.iops} IOPS`);
		if (disk) return `+${disk} GB ${t('pmDisk')}` + (extra.length ? ` (${extra.join(', ')})` : '');
		return t('pmvaShort') + (extra.length ? ` (${extra.join(', ')})` : '');
	}
	function buildHosts(r, tier) {
		const aio = st.arch === 'aio', bundled = !aio && tier.db.bundled;
		const dbHere = aio || st.place.db || bundled;
		const wcHere = aio || st.place.wc, repoHere = aio || st.place.repo;
		const repoHost = !aio && st.repo && !repoHere;
		const pmDiskAdd = st.pmva && !repoHost ? pmDisk() : 0;
		const pmRamAdd = st.pmva && (aio || dbHere) ? pmRam() : 0;
		const tags = [], notes = [];
		let i = 1, hasRepo = false, spec = dbHere ? tier.com : tier.as;
		if (dbHere) tags.push(t('dbms'));
		if (wcHere) { spec = combine(spec, r.web); tags.push('Web Console'); }
		if (st.repo && repoHere) {
			hasRepo = true;
			tags.push(t('updateRepo'));
			spec = { c: spec.c, cr: spec.cr, ram: spec.ram, disk: spec.disk, iops: (spec.iops || 0) + 150, ghz: spec.ghz, official: false };
			notes.push(t('repoAdd'));
		}
		if (pmDiskAdd || pmRamAdd) {
			spec = { c: spec.c, cr: spec.cr, ram: spec.ram + pmRamAdd, disk: spec.disk + pmDiskAdd,
				iops: (spec.iops || 0) + (pmRamAdd ? D.pmva.iops : 0), ghz: spec.ghz, official: false };
			notes.push(pmBadge(pmDiskAdd, pmRamAdd));
		}
		const rows = [kv(t('cpu'), cores(spec, r), spec.official), kv(t('ram'), num(spec.ram), spec.official, 'GB'),
			kv(t('disk'), gib(spec.disk) + (hasRepo ? ' + ' + t('repoDisk') : ''), spec.official && !hasRepo, spec.diskKind || '')];
		if (!isWin()) rows.push(kv(t('swap'), '≥ ' + (spec.ram * 1.5).toFixed(1), true, 'GB'));
		if (spec.iops > 0) rows.push(kv(t('iops'), num(spec.iops) + '+', spec.official));
		if (dbHere) rows.push(kv(t('dbms'), engine(), true, null, true));
		if (!isWin()) notes.push(dv(r.mount), dv(r.iops), dv(r.notes.kes));
		else notes.push(dv(r.notes.sync), dv(r.notes.vpm), dv(r.notes.asMin));
		const title = t('host') + ' 1 — ' + t('admin') + (tags.length ? ' + ' + tags.join(', ') : '');
		const hosts = [{ title, tag: aio ? tier.name : null, rows, notes }];
		if (!aio && !dbHere) {
			const db = tier.db, pmDbRam = st.pmva ? pmRam() : 0;
			const dbSpec = pmDbRam ? { ...db, ram: db.ram + pmDbRam, iops: (db.iops || 0) + D.pmva.iops } : db;
			const dbRows = [kv(t('engine'), engine(), true, null, true)];
			if (!db.bundled) {
				dbRows.push(kv(t('cpu'), cores(dbSpec, r), dbSpec.official), kv(t('ram'), num(dbSpec.ram), dbSpec.official, 'GB'),
					kv(t('disk'), gib(dbSpec.disk), dbSpec.official, dbSpec.diskKind || ''));
			}
			if (pmDbRam) dbRows.push(kv(t('iops'), num(dbSpec.iops) + '+', false));
			const dbNotes = [dv(r.dbms.versions), dv(r.dbms.alts)];
			if (!isWin() && st.devices > 20000) dbNotes.push(dv(r.dbms.over20k));
			else if (isWin()) dbNotes.push(dv(r.dbms.remoteDb));
			dbNotes.push(dv(r.notes.dbData));
			if (pmDbRam) dbNotes.push(pmBadge(0, pmDbRam));
			hosts.push({ title: t('host') + ' ' + ++i + ' — ' + t('dbms'), tag: tier.name, rows: dbRows, notes: dbNotes });
		}
		if (!aio && !wcHere) {
			const web = r.web;
			const webRows = [kv(t('cpu'), cores(web, r), web.official), kv(t('ram'), num(web.ram), web.official, 'GB'),
				kv(t('disk'), gib(web.disk), web.official), kv(t('port'), '8080 TCP (TLS)', true, null, true)];
			const webNotes = [dv(web.mount), dv(web.os), dv(web.browser)];
			if (isWin()) webNotes.push(dv(D.win.notes.osLegacy));
			hosts.push({ title: t('host') + ' ' + ++i + ' — Web Console', tag: t('required'), rows: webRows, notes: webNotes });
		}
		if (st.repo && !repoHere) {
			const pm = st.pmva ? pmDisk() : 0;
			hosts.push({ title: t('host') + ' ' + ++i + ' — ' + t('updateRepo'), tag: null,
				rows: [kv(t('disk'), t('repoDisk') + (pm ? ` + ${pm} GB` : ''), false), kv(t('iops'), '150+', false)],
				notes: [t('repoCardNote')].concat(pm ? [pmBadge(pm, 0)] : []) });
		}
		return hosts;
	}
	function buildPortGroups(r, tier) {
		const aio = st.arch === 'aio';
		const dbSeparate = !aio && !st.place.db && !tier.db.bundled;
		const groups = [{ label: t('admin'), rows: D.ports.core }];
		if (isWin()) groups.push({ label: t('admConsole'), rows: D.ports.winConsole });
		groups.push({ label: 'Web Console', rows: D.ports.web });
		if (!isWin()) groups.push({ label: t('iamLabel'), rows: D.ports.webLinux });
		groups.push({ label: t('webLocalLabel'), rows: [D.ports.webLocal] });
		if (dbSeparate) groups.push({ label: t('dbHost'), rows: [D.ports.dbms[isWin() ? 'win' : 'linux']] });
		groups.push({ label: t('optional'), rows: D.ports.optional.filter((x) => !(x.winOnly && !isWin())) });
		return groups;
	}
	function buildInterHosts(r, tier) {
		const aio = st.arch === 'aio', out = [];
		if (aio) return out;
		const dbRow = D.ports.dbms[isWin() ? 'win' : 'linux'];
		if (!st.place.db && !tier.db.bundled) out.push({ from: t('admin'), to: t('dbms'), port: dbRow.port, purpose: dv(dbRow.purpose) });
		if (!st.place.wc) {
			out.push({ from: t('webHost'), to: t('admin'), port: D.ports.web[1].port, purpose: dv(D.ports.web[1].purpose) });
			out.push({ from: t('browserLabel'), to: t('webHost'), port: D.ports.web[0].port, purpose: dv(D.ports.web[0].purpose) });
		}
		if (st.repo && !st.place.repo) out.push({ from: t('clients'), to: t('dpLabel'), port: '—', purpose: t('dpNote') });
		return out;
	}
	function compute() {
		const r = rules(), tiers = r.tiers;
		const tier = tiers.find((x) => Math.min(st.devices, r.cap) <= x.max) || tiers[tiers.length - 1];
		return { alerts: buildAlerts(r), hosts: buildHosts(r, tier), groups: buildPortGroups(r, tier), inter: buildInterHosts(r, tier), capped: st.devices > r.cap, cap: r.cap };
	}
	function render() {
		const result = compute();
		const parts = [versionLabel(), num(st.devices) + ' ' + t('unit'), t(st.arch === 'aio' ? 'aio' : 'dist'), 'Web Console'];
		if (st.pmva) parts.push(t('pmvaShort'));
		if (st.repo) parts.push(t('localRepo'));
		$('resultMeta').textContent = parts.join(' · ');
		$('resultMeta').title = result.capped ? t('capNote').replace('{n}', num(result.cap)) : '';
		const alerts = $('alerts');
		alerts.textContent = '';
		result.alerts.forEach((a) => {
			const node = el('div', 'alert' + (a.danger ? ' danger' : ''));
			node.appendChild(doc.createTextNode(a.text));
			node.appendChild(el('span', 'src', t('doc') + ' ' + a.src));
			alerts.appendChild(node);
		});
		const cards = $('cards');
		cards.textContent = '';
		result.hosts.forEach((host) => {
			const node = card(host.title, host.tag), list = el('dl', 'kv');
			host.rows.forEach((r) => list.appendChild(row(r.k, r.v, r.official, r.unit, r.wide)));
			node.appendChild(list);
			host.notes.forEach((n) => {
				const p = el('p', 'foot');
				p.appendChild(doc.createTextNode(n));
				node.appendChild(p);
			});
			cards.appendChild(node);
		});
		const portsBody = $('ports').querySelector('tbody');
		portsBody.textContent = '';
		result.groups.forEach((group) => {
			const head = el('tr', 'grp'), cell = td(group.label);
			cell.colSpan = 3;
			head.appendChild(cell);
			portsBody.appendChild(head);
			group.rows.forEach((r) => {
				const line = el('tr');
				line.appendChild(td(r.port));
				line.appendChild(td(r.proto));
				line.appendChild(td(dv(r.purpose)));
				portsBody.appendChild(line);
			});
		});
		const interBlock = $('hostPortsBlock'), interBody = $('hostPorts').querySelector('tbody');
		interBlock.hidden = !result.inter.length;
		interBody.textContent = '';
		result.inter.forEach((link) => {
			const line = el('tr');
			line.appendChild(td(link.from + ' → ' + link.to));
			line.appendChild(td(link.port));
			line.appendChild(td(link.purpose));
			interBody.appendChild(line);
		});
	}
	function buildMarkdown(computed) {
		const ver = currentVersion(), lines = [];
		const push = (s) => lines.push(s);
		const place = st.arch === 'aio' || st.place.wc ? t('co') : t('sep');
		push('# ' + t('mdTitle'));
		push('');
		push('- ' + t('platform') + ': ' + t(st.platform));
		push('- ' + t('version') + ': ' + versionLabel());
		push('- ' + t('mdSupport') + ': ' + (ver.ended ? t('fullEnded') : t('supportUntil')) + ' ' + ver.full + ', ' + t('supportEnd') + ' ' + ver.eos);
		push('- ' + t('devices') + ': ' + num(st.devices));
		push('- ' + t('mdArch') + ': ' + t(st.arch === 'aio' ? 'aio' : 'dist'));
		push('- ' + t('mdComp') + ': Web Console' + (st.repo ? ', ' + t('localRepo') : ''));
		push('- ' + t('webConsole') + ': ' + t('mandatory') + ', ' + place);
		push('- ' + t('pmvaShort') + ': ' + t(st.pmva ? 'enabled' : 'disabled'));
		push('');
		computed.hosts.forEach((host) => {
			push('## ' + host.title);
			host.rows.forEach((r) => push('- ' + r.k + ': ' + r.v + (r.unit ? ' ' + r.unit : '') + (r.official === false ? ' (' + t('est') + ')' : '')));
			if (host.notes.length) push('- ' + t('notesLabel') + ': ' + host.notes.join(' '));
			push('');
		});
		if (computed.alerts.length) {
			push('## ' + t('warnings'));
			computed.alerts.forEach((a) => push('- ' + a.text + ' [' + t('doc') + ' ' + a.src + ']'));
			push('');
		}
		push('## ' + t('ports'));
		push('');
		push('| ' + t('port') + ' | ' + t('proto') + ' | ' + t('purpose') + ' |');
		push('| --- | --- | --- |');
		computed.groups.forEach((group) => {
			push('| **' + group.label + '** | | |');
			group.rows.forEach((r) => push('| ' + r.port + ' | ' + r.proto + ' | ' + dv(r.purpose) + ' |'));
		});
		push('');
		if (computed.inter.length) {
			push('## ' + t('hostPorts'));
			push('');
			push('| ' + t('route') + ' | ' + t('port') + ' | ' + t('purpose') + ' |');
			push('| --- | --- | --- |');
			computed.inter.forEach((x) => push('| ' + x.from + ' → ' + x.to + ' | ' + x.port + ' | ' + x.purpose + ' |'));
			push('');
		}
		push(t('gen'));
		D.meta.sources.forEach((s) => push('- ' + s.label + ': ' + s.url));
		return lines.join('\n');
	}
	function syncDevices() {
		const slider = $('devicesRange');
		$('devicesNumber').value = st.devices;
		slider.value = String(nearestStep(st.devices));
		slider.style.setProperty('--fill', Number(slider.value) / (STEPS.length - 1) * 100 + '%');
	}
	function setDevices(value) {
		st.devices = Math.max(1, Math.min(100000, Math.round(value) || 1));
		syncDevices();
		render();
	}
	function renderPresets() {
		const box = $('presets');
		box.textContent = '';
		D.presets.forEach((p) => {
			const btn = el('button', 'chip', dv(p.label));
			btn.type = 'button';
			btn.setAttribute('aria-pressed', String(st.devices === p.value));
			btn.addEventListener('click', () => { setDevices(p.value); renderPresets(); });
			box.appendChild(btn);
		});
	}
	function renderVersions() {
		const defs = D.versions[st.platform], select = $('version'), info = $('versionInfo');
		select.textContent = '';
		defs.list.forEach((v) => {
			const opt = el('option', 'o-' + v.st, v.v + ' — ' + t('st_' + v.st) + (v.st === 'eos' && v.ended ? ' ' + v.eos : ''));
			opt.value = v.v;
			select.appendChild(opt);
		});
		select.value = st.versions[st.platform];
		const cur = currentVersion();
		info.textContent = '';
		info.className = 'field-note vinfo' + (cur.st === 'eos' ? ' eos' : '');
		info.appendChild(el('span', 'vinfo-date', (cur.ended ? t('fullEnded') : t('supportUntil')) + ' ' + cur.full + ' · ' + t('supportEnd') + ' ' + cur.eos));
		info.appendChild(doc.createTextNode(' · '));
		const link = el('a', null, t('docs'));
		link.href = cur.url;
		link.target = '_blank';
		link.rel = 'noopener';
		info.appendChild(link);
		const legacy = $('vLegacy');
		if (legacy) legacy.remove();
		if (cur.st !== 'latest') {
			const note = el('p', 'vlegacy', dv(D.versions.legacyNote));
			note.id = 'vLegacy';
			info.parentNode.appendChild(note);
		}
	}
	function syncPlacement() {
		$('place').hidden = st.arch === 'aio';
		$('stateDb').textContent = t(st.place.db ? 'co' : 'sep');
		$('stateWc').textContent = t(st.place.wc ? 'co' : 'sep');
		$('stateRepo').textContent = t(st.place.repo ? 'co' : 'sep');
		$('placeRepoRow').hidden = !st.repo;
		['Db', 'Wc', 'Repo'].forEach((name) => {
			const box = $('place' + name);
			box.setAttribute('aria-label', box.closest('.place-row').querySelector('.place-name').textContent + ' — ' + $('state' + name).textContent);
		});
	}
	function syncNotes() {
		$('webNote').textContent = t('webNote');
		$('pmvaNote').textContent = t('pmvaNote');
		$('pmvaNote').hidden = !(isWin() && !st.pmva);
	}
	function applyLanguage() {
		doc.documentElement.lang = LANG;
		qa('[data-i18n]').forEach((node) => { node.textContent = t(node.getAttribute('data-i18n')); });
		qa('.lang-btn').forEach((btn) => {
			const hit = btn.getAttribute('data-lang') === LANG;
			btn.classList.toggle('on', hit);
			btn.setAttribute('aria-pressed', String(hit));
		});
		$('version').setAttribute('aria-label', t('version'));
		$('devicesRange').setAttribute('aria-label', t('devices'));
		$('presets').setAttribute('aria-label', t('devices'));
	}
	function linkItem(s) {
		const li = el('li'), a = el('a', null, s.label);
		a.href = s.url;
		a.target = '_blank';
		a.rel = 'noopener';
		li.appendChild(a);
		return li;
	}
	function wire() {
		D.meta.sources.forEach((s) => $('sources').appendChild(linkItem(s)));
		D.meta.refs.forEach((s) => $('refs').appendChild(linkItem(s)));
		on('.lang-btn', 'click', (e) => {
			const next = e.currentTarget.getAttribute('data-lang');
			if (next === LANG) return;
			LANG = next;
			try { localStorage.setItem('ksc-lang', LANG); } catch (err) {}
			applyLanguage();
			renderPresets();
			renderVersions();
			syncNotes();
			syncPlacement();
			render();
		});
		on('input[name="platform"]', 'change', (e) => {
			st.platform = e.currentTarget.value;
			renderVersions();
			syncNotes();
			syncPlacement();
			render();
		});
		$('version').addEventListener('change', (e) => {
			st.versions[st.platform] = e.target.value;
			renderVersions();
			render();
		});
		on('input[name="arch"]', 'change', (e) => {
			st.arch = e.currentTarget.value;
			syncPlacement();
			render();
		});
		['Db', 'Wc', 'Repo'].forEach((name) => {
			$('place' + name).addEventListener('change', (e) => {
				st.place[name.toLowerCase()] = e.target.checked;
				syncPlacement();
				render();
			});
		});
		$('pmva').addEventListener('change', (e) => {
			st.pmva = e.target.checked;
			syncNotes();
			render();
		});
		$('repo').addEventListener('change', (e) => {
			st.repo = e.target.checked;
			syncPlacement();
			render();
		});
		const slider = $('devicesRange');
		slider.max = String(STEPS.length - 1);
		slider.addEventListener('input', () => {
			st.devices = STEPS[Number(slider.value)];
			$('devicesNumber').value = st.devices;
			slider.style.setProperty('--fill', Number(slider.value) / (STEPS.length - 1) * 100 + '%');
			renderPresets();
			render();
		});
		const number = $('devicesNumber');
		number.addEventListener('input', () => {
			const parsed = parseInt(number.value, 10);
			if (!isNaN(parsed)) {
				st.devices = Math.max(1, Math.min(100000, parsed));
				syncDevices();
				renderPresets();
				render();
			}
		});
		number.addEventListener('blur', () => {
			if (isNaN(parseInt(number.value, 10))) number.value = st.devices;
		});
		wireTheme();
		wireCopy();
		wirePrint();
	}
	function wireTheme() {
		const btn = $('themeToggle');
		const sync = () => {
			const light = doc.documentElement.dataset.theme === 'light';
			btn.setAttribute('aria-pressed', String(light));
			btn.setAttribute('aria-label', light ? t('themeToDark') : t('themeToLight'));
		};
		btn.addEventListener('click', () => {
			const next = doc.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
			doc.documentElement.dataset.theme = next;
			try { localStorage.setItem('ksc-theme', next); } catch (e) {}
			sync();
		});
		sync();
	}
	function wireCopy() {
		const btn = $('copyBtn');
		btn.addEventListener('click', () => {
			const text = buildMarkdown(compute()), original = btn.textContent;
			const done = () => {
				btn.textContent = t('copied');
				setTimeout(() => { btn.textContent = original; }, 1400);
			};
			const fallback = () => {
				const area = el('textarea');
				area.value = text;
				area.style.position = 'fixed';
				area.style.opacity = '0';
				doc.body.appendChild(area);
				area.select();
				try { doc.execCommand('copy'); } catch (e) {}
				doc.body.removeChild(area);
				done();
			};
			if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
			else fallback();
		});
	}
	function wirePrint() {
		$('printBtn').addEventListener('click', () => {
			let printed = 0;
			const onBefore = () => { printed = 1; };
			window.addEventListener('beforeprint', onBefore);
			window.print();
			setTimeout(() => {
				window.removeEventListener('beforeprint', onBefore);
				if (printed) return;
				let ok = 0;
				try { ok = doc.execCommand('print'); } catch (e) {}
				if (!ok) {
					const btn = $('printBtn'), original = btn.textContent;
					btn.textContent = t('printBlocked');
					setTimeout(() => { btn.textContent = original; }, 2600);
				}
			}, 400);
		});
	}
	function init() {
		applyLanguage();
		renderPresets();
		renderVersions();
		syncNotes();
		syncPlacement();
		wire();
		render();
	}
	if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
	else init();
})();
