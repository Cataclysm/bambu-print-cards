/*! Bambu Print Cards 1.1.0 | MIT License | https://github.com/Cataclysm/bambu-print-cards */
// Cards for Bambu Lab printers in Home Assistant, on top of the ha-bambulab integration:
//  - bambu-print-jobs-card:     the last print jobs with duration, filament, energy and cost
//  - bambu-print-job-card:      one print job in detail (opened from the list)
//  - bambu-ams-overview-card:   every AMS unit with its spools, climate, warnings and the way to the nozzle
//  - bambu-hotends-card:        nozzles and the hotend rack (H2C)
//  - bambu-filament-stock-card: the Bambu Cloud filament inventory by material
// One file, no build step, no dependencies.
(() => {
  const VERSION = '1.1.0', REPO = 'https://github.com/Cataclysm/bambu-print-cards';
  const JOBS = 'bambu-print-jobs-card', JOB = 'bambu-print-job-card', AMS = 'bambu-ams-overview-card', HOT = 'bambu-hotends-card', STOCK = 'bambu-filament-stock-card';

  // ---- texts: English and German built in, every other language uses English ---------------------------------
  const TEXT = {
    en: {
      jobs: 'Print jobs', job: 'Job', start: 'Start', duration: 'Duration', filament: 'Filament', energy: 'Energy', cost: 'Cost',
      loading: 'loading …', noJobs: 'No print jobs in the history.', noJob: 'Select a print job in the list.', untitled: 'Untitled', now: 'now',
      running: 'Running', done: 'Completed', aborted: 'Aborted', power: 'Power', layers: 'Layers', objects: 'Objects', skipped: '{n} skipped',
      print: 'Print', settings: 'Settings', plate: 'Build plate', speed: 'Speed', nozzle: 'Nozzle', nozzles: 'Nozzles', left: 'Left', right: 'Right',
      enlarge: 'Enlarge', close: 'Close', details: 'Print job', external: 'External spool', externals: 'External spools',
      ams: 'AMS', offline: 'offline', empty: 'empty', free: 'free', slot: 'Slot {n}', nSpools: '{n} spools', leftOver: '{t} left', drying: 'drying', rfid: 'recognised by RFID',
      toLeft: 'left', toRight: 'right', stock: 'Filament stock', nLow: '{n} nearly empty', nEmpty: '{n} empty', noStock: 'No filament in stock.', store: 'Stock',
      inUnit: 'in {u}', of: '{a} of {b}', prices: 'Filament prices', others: 'Others',
      toolheads: 'Toolheads', rack: 'Hotend rack', active: 'active', inHead: 'mounted', noHotend: 'no hotend', hotend: 'Hotend {n}', unused: 'unused', isNew: 'new',
      noFilament: 'no filament', loaded: 'filament loaded', noPrinter: 'No Bambu Lab printer found. The card needs the ha-bambulab integration, version 3.0 or later.',
      badPrinter: 'The device under "printer" is not a Bambu Lab printer.', noInventory: 'No filament inventory found. Add "Filament Inventory" in the Bambu Lab integration.',
      timeout: 'timed out', failed: 'failed', lost: 'connection lost',
      cfgNum: '"{k}" must be a number from {a} to {b}', cfgPrices: '"prices" must map filament names to a number or an entity id',
      cfgPrice: '"{k}" must be a number or an entity id', cfgGroups: '"groups" must be a list, each with "units" (a list such as [1, 2, HT 1])', cfgEntity: '"{k}" must be an entity id',
    },
    de: {
      jobs: 'Druckaufträge', job: 'Auftrag', start: 'Start', duration: 'Dauer', filament: 'Filament', energy: 'Energie', cost: 'Kosten',
      loading: 'lädt …', noJobs: 'Keine Druckaufträge im Verlauf.', noJob: 'Einen Auftrag in der Liste Druckaufträge antippen.', untitled: 'Unbenannt', now: 'jetzt',
      running: 'Läuft', done: 'Abgeschlossen', aborted: 'Abgebrochen', power: 'Leistung', layers: 'Schichten', objects: 'Objekte', skipped: '{n} übersprungen',
      print: 'Druck', settings: 'Einstellungen', plate: 'Druckplatte', speed: 'Geschwindigkeit', nozzle: 'Düse', nozzles: 'Düsen', left: 'Links', right: 'Rechts',
      enlarge: 'Vergrößern', close: 'Schließen', details: 'Druckauftrag', external: 'Externe Spule', externals: 'Externe Spulen',
      ams: 'AMS', offline: 'offline', empty: 'leer', free: 'frei', slot: 'Slot {n}', nSpools: '{n} Spulen', leftOver: '{t} übrig', drying: 'trocknet', rfid: 'per RFID erkannt',
      toLeft: 'links', toRight: 'rechts', stock: 'Filamentlager', nLow: '{n} fast leer', nEmpty: '{n} leer', noStock: 'Kein Filament im Bestand.', store: 'Lager',
      inUnit: 'in {u}', of: '{a} von {b}', prices: 'Filamentpreise', others: 'Sonstige',
      toolheads: 'Druckköpfe', rack: 'Wechsler', active: 'aktiv', inHead: 'im Kopf', noHotend: 'kein Hotend', hotend: 'Hotend {n}', unused: 'unbenutzt', isNew: 'neu',
      noFilament: 'kein Filament', loaded: 'Filament geladen', noPrinter: 'Kein Bambu-Lab-Drucker gefunden. Die Karte braucht die Integration ha-bambulab ab Version 3.0.',
      badPrinter: 'Das Gerät unter „printer“ ist kein Bambu-Lab-Drucker.', noInventory: 'Kein Filamentbestand gefunden. In der Integration Bambu Lab „Filament Inventory“ hinzufügen.',
      timeout: 'Zeitüberschreitung', failed: 'Fehler', lost: 'Verbindung unterbrochen',
      cfgNum: '„{k}“ muss eine Zahl von {a} bis {b} sein', cfgPrices: '„prices“ muss Filamentnamen eine Zahl oder Entitäts-ID zuordnen',
      cfgPrice: '„{k}“ muss eine Zahl oder Entitäts-ID sein', cfgGroups: '„groups“ muss eine Liste sein, jeweils mit „units“ (Liste wie [1, 2, HT 1])', cfgEntity: '„{k}“ muss eine Entitäts-ID sein',
    },
  };
  // short names for values the integration translates at length; languages not listed use the integration's own texts
  const NAMES = {
    en: {
      nozzle: {hardened_steel: 'Hardened steel', stainless_steel: 'Stainless steel', brass: 'Brass', tungsten_carbide: 'Tungsten carbide',
        high_flow_hardened_steel: 'Hardened steel HF', high_flow_stainless_steel: 'Stainless steel HF', high_flow_tungsten_carbide: 'Tungsten carbide HF'},
      plate: {textured_plate: 'Textured PEI', cool_plate: 'Cool Plate', supertack_plate: 'SuperTack', cool_plate_supertack: 'SuperTack', eng_plate: 'Engineering', engineering_plate: 'Engineering', hot_plate: 'High Temp', high_temp_plate: 'High Temp', none: '–'},
      speed: {silent: 'Silent', standard: 'Standard', sport: 'Sport', ludicrous: 'Ludicrous'},
      change: {calibration: 'calibrating', changing_filament: 'changing filament', checking_position: 'checking position', cold_pull: 'cold pull', cutting_filament: 'cutting filament', heating_nozzle: 'heating nozzle',
        pulling_back_filament: 'pulling back filament', purging_old_filament: 'purging old filament', pushing_new_filament: 'feeding new filament', rfid_identifying: 'reading RFID', self_check: 'self check'},
    },
    de: {
      nozzle: {hardened_steel: 'Gehärteter Stahl', stainless_steel: 'Edelstahl', brass: 'Messing', tungsten_carbide: 'Wolframkarbid',
        high_flow_hardened_steel: 'Gehärteter HF-Stahl', high_flow_stainless_steel: 'HF-Edelstahl', high_flow_tungsten_carbide: 'HF-Wolframkarbid'},
      plate: {textured_plate: 'Texturierte PEI', cool_plate: 'Cool Plate', supertack_plate: 'SuperTack', cool_plate_supertack: 'Cool Plate SuperTack', eng_plate: 'Engineering', engineering_plate: 'Engineering', hot_plate: 'High Temp', high_temp_plate: 'High Temp', none: '–'},
      speed: {silent: 'Leise', standard: 'Standard', sport: 'Sport', ludicrous: 'Ludicrous'},
      change: {calibration: 'kalibriert', changing_filament: 'Filamentwechsel', checking_position: 'prüft Position', cold_pull: 'Cold Pull', cutting_filament: 'schneidet Filament', heating_nozzle: 'Düse heizt',
        pulling_back_filament: 'zieht Filament zurück', purging_old_filament: 'spült altes Filament', pushing_new_filament: 'führt neues Filament ein', rfid_identifying: 'liest RFID', self_check: 'Selbsttest'},
    },
  };
  const NO_CHANGE = ['idle', 'filament_loaded', 'debug', 'unknown', 'unavailable'];
  const baseLang = l => String(l || 'en').toLowerCase().split(/[-_]/)[0];
  const tr = (lang, key, vars = {}) => (TEXT[baseLang(lang)] || TEXT.en)[key].replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  // config errors appear before hass is known: use the page's language
  const uiLang = () => document.querySelector('home-assistant')?.hass?.locale?.language || navigator.language || 'en';
  const langOf = h => h?.locale?.language || h?.language || 'en';

  // ---- helpers -----------------------------------------------------------------------------------------------
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const str = v => (typeof v === 'string' && v.trim()) || null;
  const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const isId = v => typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v);
  const GONE = ['unavailable', 'unknown', '', null, undefined];
  const val = s => (s && !GONE.includes(s.state) ? s.state : null);
  const toNum = x => (x === null || x === undefined || x === '' || !isFinite(+x) ? null : +x);
  // '#F4A925FF' or 'F4A925FF' -> '#F4A925'; fully transparent means "no colour known"
  const hex = c => { const m = /^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(typeof c === 'string' ? c : ''); return m && !/^00$/.test(m[2] || 'FF') ? `#${m[1]}` : ''; };
  // a spool with several colours shows them side by side
  const paint = (c, all) => { const l = [...new Set((Array.isArray(all) ? all : []).map(hex).filter(Boolean))];
    return l.length > 1 ? `linear-gradient(90deg, ${l.map((x, i) => `${x} ${(i / l.length * 100).toFixed(0)}% ${((i + 1) / l.length * 100).toFixed(0)}%`).join(', ')})` : hex(c) || 'transparent'; };

  // numbers, dates and money follow the Home Assistant profile. Formatters are kept: building one is slow
  const FMT = new Map();
  const cached = (key, make) => { let f = FMT.get(key); if (!f) FMT.set(key, f = make()); return f; };
  const numLoc = h => { const nf = h?.locale?.number_format || 'language';
    return {comma_decimal: ['en-US', 'en'], decimal_comma: ['de', 'es', 'it'], space_comma: ['fr', 'sv', 'cs'], quote_decimal: ['de-CH'], none: 'en-US', system: undefined}[nf === 'language' ? '' : nf] ?? (nf === 'system' ? undefined : langOf(h)); };
  const fmtNum = (h, x, dec = 0) => cached(`n|${langOf(h)}|${h?.locale?.number_format}|${dec}`, () =>
    new Intl.NumberFormat(numLoc(h), {minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: h?.locale?.number_format !== 'none'})).format(x);
  const fmtMoney = (h, x) => cached(`m|${langOf(h)}|${h?.locale?.number_format}|${h?.config?.currency}`, () =>
    new Intl.NumberFormat(numLoc(h), {style: 'currency', currency: h?.config?.currency || 'EUR'})).format(x);
  const zoneOf = h => (h?.locale?.time_zone === 'server' ? h.config?.time_zone : undefined);
  const fmtTime = (h, t) => { const tf = h?.locale?.time_format;
    return cached(`t|${langOf(h)}|${tf}|${zoneOf(h)}`, () => new Intl.DateTimeFormat(tf === 'system' ? undefined : langOf(h),
      {hour: '2-digit', minute: '2-digit', timeZone: zoneOf(h), ...(tf === '12' ? {hour12: true} : tf === '24' ? {hourCycle: 'h23'} : {})})).format(t); };
  const fmtDay = (h, t) => cached(`d|${langOf(h)}|${zoneOf(h)}`, () => new Intl.DateTimeFormat(langOf(h), {weekday: 'short', day: '2-digit', month: '2-digit', timeZone: zoneOf(h)})).format(t);
  const fmtDur = min => (min >= 60 ? [`${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`, 'h'] : [String(min), 'min']);
  const fmtKwh = (h, k) => fmtNum(h, k, k < 1 ? 2 : 1);
  const fmtG = (h, g) => fmtNum(h, g, g < 10 ? 1 : 0);

  // parts of a header text with " · " between them, as text: [..., {text, color}]
  const dots = parts => parts.flatMap((p, i) => (i ? [' · ', p] : [p]));
  // a websocket or API request that always settles: on a dead connection a call may never be answered
  const settle = (p, ms = 45e3) => { let t; const late = new Promise((_, no) => { t = setTimeout(() => no({code: 'timeout'}), ms); });
    return Promise.race([p, late]).finally(() => clearTimeout(t)); };
  const errText = (lang, e) => (typeof e === 'number' ? tr(lang, 'lost') : e?.code === 'timeout' ? tr(lang, 'timeout') : String(e?.message || e?.code || tr(lang, 'failed')));
  const history = (h, ids, from, to, attrs) => (ids.length ? settle(h.callWS({type: 'history/history_during_period', start_time: new Date(from).toISOString(),
    ...(to ? {end_time: new Date(to).toISOString()} : {}), entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false})) : Promise.resolve({}));
  const T = x => (x.lu ?? x.lc) * 1000;

  // bring the DOM below `a` in line with `b`, touching only what differs: icons keep their pictures and nothing blinks
  function morph(a, b) {
    const A = [...a.childNodes], B = [...b.childNodes];
    B.forEach((n, i) => {
      const o = A[i];
      if (!o) { a.appendChild(n); return; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName) { a.replaceChild(n, o); return; }
      if (o.nodeType !== 1) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
      for (const {name} of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name);
      for (const {name, value} of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value);
      morph(o, n);
    });
    for (const o of A.slice(B.length)) o.remove();
  }

  // ---- the printer: everything is found through the device and the integration's translation keys, so entity ids can be in any language -----
  const MODELS = {ents: null, devs: null, map: new Map()};
  const tail = id => { const m = /(\d+)$/.exec(id || ''); return m ? +m[1] : 0; };
  function scan(h) {
    if (MODELS.ents === h.entities && MODELS.devs === h.devices) return MODELS;
    const by = new Map(), printers = []; let stock = null;
    for (const [id, e] of Object.entries(h.entities || {})) {
      if (e.platform !== 'bambu_lab' || !e.device_id || !e.translation_key) continue;
      let d = by.get(e.device_id);
      if (!d) by.set(e.device_id, d = []);
      d.push([e.translation_key, id]);
      if (e.translation_key === 'print_status') printers.push(e.device_id);
      if (e.translation_key === 'filament_inventory') stock = stock || id;
    }
    Object.assign(MODELS, {ents: h.entities, devs: h.devices, by, printers, stock, map: new Map()});
    return MODELS;
  }
  function printer(h, want) {
    const M = scan(h), id = want || M.printers[0];
    if (!id || !M.printers.includes(id)) return null;
    if (M.map.has(id)) return M.map.get(id);
    const own = M.by.get(id), all = (l, k) => l.filter(x => x[0] === k).map(x => x[1]).sort((a, b) => tail(a) - tail(b) || (a < b ? -1 : 1));
    const first = l => { const o = {}; for (const [k, e] of l) if (!(k in o)) o[k] = e; return o; };
    const P = {id, e: first(own), track: all(own, 'track_switch_input'), units: [], external: [], rack: [], stock: M.stock};
    for (const [d, list] of M.by) {
      const dev = h.devices?.[d];
      if (dev?.via_device_id !== id) continue;
      const slots = all(list, 'tray');
      if (slots.length) {
        // "H2C_<serial>_AMS_1", "..._AMS_128" (the first AMS HT), "..._AMS_3H"
        const name = dev.name || '', n = /_AMS_(\d+)$/.exec(name), no = n ? +n[1] : null, ht = no !== null && no >= 128, model = dev.model || (ht ? 'AMS HT' : 'AMS');
        P.units.push({dev: d, no: no === null ? null : ht ? no - 127 : no, ht, index: no === null ? null : ht ? no : no - 1, model, custom: dev.name_by_user || null, slots, e: first(list)});
      }
      P.external.push(...all(list, 'external_spool').map(e => [dev.name || '', e]));
      const hours = all(list, 'hotend_rack_hotend_used_time');
      const numbered = x => +(/(\d+)(?!.*\d)/.exec(x)?.[1] ?? 0);
      for (const e of all(list, 'hotend_rack_hotend')) P.rack.push({id: e, no: numbered(e), hours: hours.find(x => x.startsWith(`${e}_`)) || hours.find(x => numbered(x) === numbered(e)) || null});
    }
    P.units.sort((a, b) => a.ht - b.ht || (a.no ?? 99) - (b.no ?? 99));
    P.external = P.external.sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(x => x[1]);
    const count = m => P.units.filter(u => u.model === m).length;
    for (const u of P.units) u.label = u.custom || (count(u.model) > 1 && u.no !== null ? `${u.model} (${u.no})` : u.model);
    M.map.set(id, P);
    return P;
  }
  // the key of a print's weight per spool -> where that spool sits: "AMS 1 Tray 2", "AMS HT 3" (before 3.0: "AMS 130 Tray 1"),
  // "AMS Lite Tray 1", "AMS 3H Tray 5", "External Spool", "External Spool 2"
  function spoolOf(P, key, lang) {
    let m = /^External Spool(?: (\d))?$/.exec(key);
    if (m) { const i = (+m[1] || 1) - 1; return P.external[i] ? {id: P.external[i], at: P.external.length > 1 ? `${tr(lang, 'external')} ${i + 1}` : tr(lang, 'external')} : null; }
    let u = null, slot = 1;
    if ((m = /^AMS HT (\d+)$/.exec(key))) u = P.units.find(x => x.ht && x.no === +m[1]);
    else if ((m = /^AMS (\d+) Tray (\d+)$/.exec(key))) { const n = +m[1]; slot = +m[2]; u = P.units.find(x => (n >= 128 ? x.ht && x.no === n - 127 : !x.ht && x.no === n)); }
    else if ((m = /^(AMS .+) Tray (\d+)$/.exec(key))) { slot = +m[2]; u = P.units.find(x => x.model.toLowerCase() === m[1].toLowerCase()); }
    return u && u.slots[slot - 1] ? {id: u.slots[slot - 1], at: u.slots.length > 1 ? `${u.label} · ${slot}` : u.label} : null;
  }
  // HMS messages (the printer's health system) that name a spool: "AMS B Slot 2: ...", "AMS-HT A Slot 1 ..."
  function spoolWarnings(P, s) {
    const a = s?.attributes || {}, n = s?.state === 'on' ? (a.Count ?? 1) : 0, out = [];
    for (let i = 1; i <= n; i++) { const text = String(a[`${i}-Error`] || ''), m = /AMS[\s-]*(HT[\s-]*)?([A-H])\s*Slot\s*(\d)/i.exec(text);
      if (!m) continue;
      const no = m[2].toUpperCase().charCodeAt(0) - 64, unit = P.units.find(u => u.ht === !!m[1] && u.no === no);
      if (unit) out.push({unit, slot: +m[3], text}); }
    return out;
  }
  // the integration's name for a value: ours where we have one, else its own translation, else the bare value
  function named(h, group, id, v) {
    if (GONE.includes(v)) return '–';
    const own = NAMES[baseLang(langOf(h))]?.[group]?.[v];
    if (own) return own;
    const s = h.states[id], t = s && h.formatEntityState ? h.formatEntityState({...s, state: v}) : v;
    return t && t !== v ? t : String(v).replace(/_/g, ' ');
  }

  // ---- prices: a number or an entity; filament by the name the AMS shows ("PLA Matte" also stands for "Bambu PLA Matte", "PLA" for every PLA) -----
  const priceVal = (h, p) => (typeof p === 'number' ? p : p ? toNum(val(h.states[p])) : null);
  function filamentPrice(h, cfg, name) {
    const n = String(name || '').replace(/^Bambu /, ''), K = Object.keys(cfg.prices);
    const k = K.find(x => x === n || x === name) ?? K.filter(x => n.startsWith(`${x} `)).sort((a, b) => b.length - a.length)[0];
    return (k !== undefined ? priceVal(h, cfg.prices[k]) : null) ?? priceVal(h, cfg.standard);
  }

  // ---- print jobs, put together from the recorder's history ----------------------------------------------------------
  // A job runs from the status entering prepare/slicing/running until it finishes, fails or the printer goes off. Its energy
  // is the meter's reading at the end minus the one at the start.
  const BUSY = ['prepare', 'slicing', 'running', 'pause'], OVER = ['finish', 'failed', 'idle', 'offline'];
  const STORE = new Map(), SELECTED = new Map();
  const KWH = {Wh: .001, kWh: 1, MWh: 1000};
  const announce = (S, P) => { for (const c of S.cards) if (c.isConnected) c._render(); else S.cards.delete(c);
    window.dispatchEvent(new CustomEvent('bambu-print-jobs', {detail: {printer: P.id}})); };
  function jobStore(h, P, cfg, card) {
    const key = `${P.id}|${cfg.energy}|${cfg.days}`;
    let S = STORE.get(key);
    if (!S) STORE.set(key, S = {t: 0, busy: false, err: null, rows: null, key: '', grid: undefined, cards: new Set(), sel: 0});
    S.cfg = cfg;
    if (card) S.cards.add(card);
    const st = h.states[P.e.print_status]?.state, k = BUSY.includes(st) ? 'busy' : st;
    if (!S.busy && h.callWS && ((S.key !== k && Date.now() - S.t > 2e3) || Date.now() - S.t > (S.err ? 6e4 : 18e5))) {
      S.busy = true; S.key = k;
      const from = Date.now() - (cfg.days + 1) * 864e5, E = P.e;
      Promise.all([
        history(h, [E.print_status, E.subtask_name, E.print_progress, cfg.energy].filter(Boolean), from, null, false),
        history(h, [E.print_weight].filter(Boolean), from, null, true),     // its attributes give the grams per spool
        // the electricity price of the Energy dashboard: a fixed one or an entity
        S.grid !== undefined || cfg.energyPrice != null || !cfg.energy ? null : settle(h.callWS({type: 'energy/get_prefs'})).then(r => {
          const g = (r?.energy_sources || []).find(x => x.type === 'grid'), f = g?.flow_from?.[0] || g || {};
          S.grid = f.entity_energy_price || (typeof f.number_energy_price === 'number' ? f.number_energy_price : null); }, () => {}),
      ]).then(async ([a, w]) => {
        const weight = w[E.print_weight] || [], ids = [...new Set(weight.flatMap(x => Object.keys(x.a || {})).map(x => spoolOf(P, x, 'en')?.id).filter(Boolean))];
        const names = await history(h, ids, from, null, false);
        const ok = r => (r || []).filter(x => !GONE.includes(x.s));
        S.rows = {status: ok(a[E.print_status]), name: ok(a[E.subtask_name]), progress: ok(a[E.print_progress]), energy: ok(a[cfg.energy]), weight: ok(weight), names: Object.fromEntries(Object.entries(names).map(([i, r]) => [i, ok(r)]))};
        S.err = null; S.from = from;
      }).catch(e => { S.err = e; }).finally(() => { S.busy = false; S.t = Date.now(); S.memo = null; announce(S, P); });
    }
    return S;
  }
  // last row at or before t (rows are sorted by time)
  const idx = (r, t) => { let a = 0, b = r.length; while (a < b) { const m = (a + b) >> 1; if (T(r[m]) <= t) a = m + 1; else b = m; } return a - 1; };
  const at = (r, t) => r[idx(r, t)]?.s ?? null;
  function jobList(h, P, S) {
    if (!S.rows) return null;
    const E = P.e, C = S.cfg, eprice = priceVal(h, C.energyPrice ?? S.grid ?? null);
    const live = [E.print_status, E.subtask_name, E.print_progress, E.print_weight, C.energy].map(id => h.states[id]);
    const busyNow = BUSY.includes(live[0]?.state), sig = [...live, eprice, C, ...Object.values(C.prices).concat(C.standard).map(p => priceVal(h, p)), busyNow ? Math.floor(Date.now() / 6e4) : 0];
    if (S.memo && S.memo.rows === S.rows && sig.every((x, i) => x === S.memo.sig[i])) return S.memo.list;
    // the recorder writes with a delay: a newer live state goes on the end
    const plus = (r, s, changed) => { const t = s && !GONE.includes(s.state) ? Date.parse(changed ? s.last_changed : s.last_updated) : NaN;
      return isNaN(t) || (r.length && T(r[r.length - 1]) >= t) ? r : [...r, {s: s.state, a: s.attributes, lu: t / 1000}]; };
    const R = {status: plus(S.rows.status, live[0], true), name: plus(S.rows.name, live[1]), progress: plus(S.rows.progress, live[2]), weight: plus(S.rows.weight, live[3]), energy: plus(S.rows.energy, live[4])};
    const unit = KWH[live[4]?.attributes?.unit_of_measurement] ?? 1;
    const raw = []; let cur = null;
    for (const x of R.status) {
      if (BUSY.includes(x.s)) { if (!cur) cur = {start: T(x)}; }
      else if (cur && OVER.includes(x.s)) { raw.push({...cur, end: T(x), ok: x.s === 'finish'}); cur = null; }
    }
    if (cur) raw.push({...cur, end: null, ok: false});
    const list = raw.reverse().map(j => {
      const running = j.end === null, end = j.end ?? Date.now(), part = running || !j.ok;
      const name = (at(R.name, end - 1e3) || at(R.name, j.start + 12e4) || '').replace(/_/g, ' ');
      // the meter reports about once a minute: the job's end is the first reading at or after it
      const e0 = toNum(at(R.energy, j.start)), after = R.energy[idx(R.energy, end - 1) + 1], e1 = toNum(running ? at(R.energy, end) : after ? after.s : at(R.energy, end + 6e4));
      const kwh = e0 !== null && e1 !== null && e1 >= e0 ? (e1 - e0) * unit : null;
      // the printer reports the whole print's weight; a running or aborted job has used its progress' share of it (an estimate)
      let wi = idx(R.weight, end - 1e3); while (wi >= 0 && !(+R.weight[wi].s > 0) && T(R.weight[wi]) > j.start) wi--;
      const wr = wi >= 0 && T(R.weight[wi]) >= j.start - 6e4 ? R.weight[wi] : null, whole = toNum(wr?.s), pr = toNum(at(R.progress, end - 1e3));
      const share = !(whole > 0) ? null : part ? (pr !== null && pr >= 0 && pr <= 100 ? pr / 100 : null) : 1, grams = share === null ? null : whole * share;
      let filamentCost = null;
      if (grams !== null) {
        const parts = Object.entries(wr.a || {}).filter(([, v]) => typeof v === 'number').map(([k, v]) => [spoolOf(P, k, 'en'), v]).filter(([s]) => s);
        const nameAt = id => { const r = S.rows.names[id] || []; return at(r, j.start + 3e5) ?? r[0]?.s ?? val(h.states[id]); };
        const sum = parts.reduce((a, [, v]) => a + v, 0), rest = Math.max(0, whole - sum), costs = parts.map(([s, v]) => [filamentPrice(h, C, nameAt(s.id)), v]);
        if (rest > .05) costs.push([priceVal(h, C.standard), rest]);
        if (costs.length && costs.every(([p]) => p !== null)) filamentCost = costs.reduce((a, [p, v]) => a + p * v, 0) / 1000 * share;
      }
      const energyCost = kwh !== null && eprice !== null ? kwh * eprice : null;
      return {start: j.start, end: j.end, running, ok: j.ok, name, minutes: Math.round((end - j.start) / 6e4), kwh, grams, share, estimated: part && grams !== null, energyCost, filamentCost,
        cost: energyCost === null && filamentCost === null ? null : (energyCost || 0) + (filamentCost || 0)};
    });
    S.memo = {rows: S.rows, sig, list};
    return list;
  }

  // plate pictures: the integration keeps the model and its picture of every print it sees. A job is matched by name, else by time
  const PICS = {t: 0, busy: false, files: null, url: {}, wait: {}, cards: new Set()};
  const picsDone = () => { for (const c of PICS.cards) if (c.isConnected) c._render(); else PICS.cards.delete(c); };
  const plain = x => String(x || '').toLowerCase().replace(/(\.gcode)?\.3mf$/, '').replace(/[_\s]+/g, ' ').trim();
  function picture(h, P, j, newest, card) {
    PICS.cards.add(card);
    if (!PICS.busy && Date.now() - PICS.t > 3e5 && h.callApi) { PICS.busy = true;
      settle(h.callApi('GET', 'bambu_lab/print_history')).then(r => { PICS.files = r?.files || []; }, () => { PICS.files = PICS.files || []; }).finally(() => { PICS.t = Date.now(); PICS.busy = false; picsDone(); }); }
    const end = j.end ?? Date.now(), tm = x => Date.parse(x.modified), near = x => tm(x) >= j.start - 9e5 && tm(x) <= end + 3e5, n = plain(j.name);
    const files = (PICS.files || []).filter(x => x.thumbnail_path && (!x.printer_device_id || x.printer_device_id === P.id));
    const same = files.filter(x => { const f = plain(x.filename); return f.length > 2 && n && (f === n || n.includes(f) || f.includes(n)); });
    const file = same.find(near) || same[0] || files.filter(near).sort((a, b) => Math.abs(tm(a) - j.start) - Math.abs(tm(b) - j.start))[0], p = file?.thumbnail_path;
    if (p && !PICS.url[p] && !PICS.wait[p] && h.callWS) { PICS.wait[p] = true;
      settle(h.callWS({type: 'auth/sign_path', path: `/api/bambu_lab/file_cache/${p.split('/').map(encodeURIComponent).join('/')}`, expires: 86400}))
        .then(r => { PICS.url[p] = r.path; setTimeout(() => { delete PICS.url[p]; }, 8e7); picsDone(); }, () => { setTimeout(() => { delete PICS.wait[p]; }, 3e5); return 1; })
        .then(failed => { if (!failed) delete PICS.wait[p]; }); }
    if (p && PICS.url[p]) return PICS.url[p];
    // the printer's own picture is always the latest print's. Its address never changes, so the time it changed goes with it
    const c = newest && h.states[P.e.cover_image], u = c && val(c) && c.attributes.entity_picture;
    return u ? `${u}${u.includes('?') ? '&' : '?'}v=${encodeURIComponent(c.state)}` : '';
  }
  // a picture large, above everything; a click or Esc closes it
  function zoom(url, label) {
    const d = document.createElement('dialog'), i = document.createElement('img');
    d.style.cssText = 'padding:0;border:0;background:none;max-width:none;max-height:none;cursor:zoom-out;outline:none';
    i.style.cssText = 'display:block;width:min(88vw, 720px);max-height:86vh;object-fit:contain;box-sizing:border-box;padding:16px;border-radius:20px;background:var(--card-background-color, #1c1c1c)';
    i.src = url; i.alt = label;
    d.append(i); d.addEventListener('click', e => { e.stopPropagation(); d.close(); }); d.addEventListener('close', () => d.remove());
    d.addEventListener('keydown', e => { if (e.key === 'Escape') e.stopPropagation(); });
    document.body.append(d); d.showModal();
  }

  // ---- shared look -------------------------------------------------------------------------------------------
  const LINE = 'color-mix(in srgb, var(--primary-text-color, #fff) 15%, transparent)';
  const LABEL = 'font-size:11px; font-weight:700; letter-spacing:.1em; line-height:13px; text-transform:uppercase; color:color-mix(in srgb, var(--primary-text-color) 78%, transparent);';
  const layer = pct => `color-mix(in srgb, var(--_s) ${pct}%, var(--_l))`;      // the boxes inside a card, each a little lighter than the one around it
  const BASE_CSS = `
:host { display:block; --_s:var(--bambu-cards-surface, var(--card-background-color, #1c1c1c)); --_l:var(--bambu-cards-light, var(--primary-text-color, #fff));
  --_a:var(--bambu-cards-accent, var(--info-color, #039be5)); --_ab:var(--bambu-cards-accent-background, color-mix(in srgb, var(--_a) 18%, transparent)); --_at:var(--bambu-cards-accent-text, #fff);
  --_w:var(--warning-color, #ffb74d); --_e:var(--error-color, #ff6b6b); }
ha-card { display:block; padding:14px 16px; line-height:normal; -webkit-backdrop-filter:var(--ha-card-backdrop-filter, none); backdrop-filter:var(--ha-card-backdrop-filter, none); }
ha-card.boxed { padding-top:10px; }
.w { container-type:inline-size; }
[data-e], [data-job], [data-h] { cursor:pointer; }
.hdr { display:flex; align-items:center; gap:10px; margin-bottom:10px; min-height:32px; }
.hdr > ha-icon { flex:none; --mdc-icon-size:22px; color:var(--secondary-text-color); }
.hdr .t { flex:1 1 auto; font-size:18px; color:var(--primary-text-color); }
.hdr .m { display:inline-flex; align-items:center; gap:4px; font-size:12px; color:var(--secondary-text-color); text-align:right; }
.hdr .m ha-icon { flex:none; --mdc-icon-size:16px; display:inline-flex; } .hdr .m + .m { margin-left:2px; } .hdr .m[data-h]:hover { filter:brightness(1.4); }
.hdr .go { position:relative; top:-.08em; }
.hdr.bare { min-height:0; }
.note { font-size:12px; color:var(--secondary-text-color); } .note.e { color:var(--_e); }
.sub { display:flex; align-items:center; gap:8px; ${LABEL} margin:2px 0; }
.sub::after { content:''; order:1; flex:1; border-top:1px solid ${LINE}; }
.sub .sr { order:2; }
.cols { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); column-gap:18px; }
@container (max-width:400px) { .cols { grid-template-columns:minmax(0,1fr); row-gap:14px; } .cols.tight { row-gap:0; } }
.li { display:grid; grid-template-columns:18px minmax(0,1fr) auto; align-items:center; column-gap:7px; height:22px; font-size:13px; color:var(--secondary-text-color); border-radius:6px; }
.li[data-e]:hover { background:color-mix(in srgb, var(--primary-text-color, #fff) 4%, transparent); }
.li ha-icon { --mdc-icon-size:16px; width:16px; height:16px; display:flex; }
.li .x { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .li .v { white-space:nowrap; color:var(--primary-text-color); font-variant-numeric:tabular-nums; }
`;
  const line = (icon, name, value, id) => `<div class="li"${id ? ` data-e="${esc(id)}"` : ''}><ha-icon icon="${icon}"></ha-icon><span class="x">${esc(name)}</span><span class="v">${value}</span></div>`;

  class BaseCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode: 'open'});
      const up = (ev, sel) => ev.target.closest && ev.target.closest(sel);
      this.shadowRoot.addEventListener('click', ev => {
        let t;
        if ((t = up(ev, '[data-zoom]'))) { ev.stopPropagation(); zoom(t.dataset.zoom, t.alt); }
        else if ((t = up(ev, '[data-h]'))) { ev.stopPropagation(); this._act(this._head[+t.dataset.h]); }
        else if ((t = up(ev, '[data-job]'))) { ev.stopPropagation(); this._open(+t.dataset.job); }
        else if ((t = up(ev, '[data-e]'))) { ev.stopPropagation(); this._act({action: 'more-info', entity: t.dataset.e}); }
      });
      this.shadowRoot.addEventListener('keydown', ev => { const t = ev.key === 'Enter' && up(ev, '[tabindex]'); if (t) t.click(); });
    }
    setConfig(config) { this._cfg = this._normalize(config || {}); this._raw = config; this._seen = null; if (this._hass) this._render(); }
    set hass(hass) { this._hass = hass; if (this._changed()) this._render(); }
    get hass() { return this._hass; }

    // HA hands over a new hass with every state change of the house: go on only when something this card shows is new
    _changed() {
      const h = this._hass;
      if (!this._cfg || !h) return false;
      const P = this._cfg.free ? null : printer(h, this._cfg.printer), ids = this._watch(P, h).filter(Boolean);
      const seen = [h.locale, h.language, h.entities, h.devices, ...ids.map(id => h.states[id])], same = this._seen && this._seen.length === seen.length && seen.every((v, i) => v === this._seen[i]);
      this._seen = seen;
      return !same;
    }
    connectedCallback() { this._arm(); this._render(); }
    disconnectedCallback() { clearTimeout(this._timer); }
    // once a minute: a running job goes on, and data that is due is fetched
    _arm() { clearTimeout(this._timer);
      this._timer = setTimeout(() => { if (!this.isConnected) return; if (!document.hidden && this.constructor.TICK) this._render(); this._arm(); }, 6e4 - Date.now() % 6e4 + 20); }

    _render() {
      const h = this._hass, c = this._cfg;
      if (!c || !h || !this.isConnected) return;
      const root = this.shadowRoot;
      if (!root.firstChild) root.innerHTML = `<style>${BASE_CSS}${this.constructor.CSS}</style><ha-card></ha-card>`;
      this._t = (k, v) => tr(langOf(h), k, v);
      const P = c.free ? null : printer(h, c.printer), t = document.createElement('template');
      this._boxed = false;
      t.innerHTML = `<div class="w">${!P && !c.free ? this._header([]) + `<div class="note">${esc(this._t(c.printer ? 'badPrinter' : 'noPrinter'))}</div>` : this._html(h, P, c)}</div>`;
      const card = root.querySelector('ha-card');
      card.classList.toggle('boxed', this._boxed);
      morph(card, t.content);
    }
    // the header. A box around the card (custom:dash-stack of dash-popup) can take it over; else the card draws its own.
    // items: [{text, icon, color, title, tap_action}]
    _header(items) {
      const c = this._cfg, D = this.constructor, title = c.title === false ? undefined : c.title ?? this._t(D.TITLE);
      this._head = items.map(x => x.tap_action);
      if (!c.header) return '';
      const detail = {...(c.title === false ? {} : {name: title, icon: c.icon}), items};
      if (!this.dispatchEvent(new CustomEvent('dash-header', {bubbles: true, composed: true, cancelable: true, detail}))) { this._boxed = true; return ''; }
      if (c.title === false && !items.length) return '';
      const right = items.map((x, i) => `<span class="m"${x.tap_action ? ` data-h="${i}"` : ''}${x.title ? ` title="${esc(x.title)}"` : ''}${x.color ? ` style="color:${x.color}"` : ''}>${x.icon ? `<ha-icon icon="${esc(x.icon)}"></ha-icon>` : ''}<span>${
        [].concat(x.text).map(p => (typeof p === 'object' ? `<span${p.color ? ` style="color:${p.color}"` : ''}>${esc(p.text)}</span>` : esc(p))).join('')}</span>${x.tap_action?.action === 'navigate' ? '<span class="go">›</span>' : ''}</span>`).join('');
      return `<div class="hdr${c.title === false ? ' bare' : ''}">${c.title === false ? '' : `<ha-icon icon="${esc(c.icon)}"></ha-icon><span class="t">${esc(title)}</span>`}${right}</div>`;
    }
    _act(a) {
      if (a?.action === 'more-info') this.dispatchEvent(new CustomEvent('hass-more-info', {bubbles: true, composed: true, detail: {entityId: a.entity}}));
      if (a?.action === 'navigate') { window.history.pushState(null, '', a.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', {detail: {replace: false}})); }
    }
    _watch() { return []; }
    getGridOptions() { return {columns: 12, min_columns: 6}; }
    getCardSize() { return 6; }
    static getStubConfig() { return {}; }
  }
  const fail = (tag, key, vars) => { throw new Error(`${tag}: ${tr(uiLang(), key, vars)}`); };
  function common(tag, c, icon) {
    const n = (k, d, a, b) => { const v = c[k] ?? d; if (typeof v !== 'number' || !(v >= a && v <= b)) fail(tag, 'cfgNum', {k, a, b}); return v; };
    const entity = k => { if (c[k] == null || c[k] === '') return null; if (!isId(c[k])) fail(tag, 'cfgEntity', {k}); return c[k]; };
    const price = k => { const v = c[k]; if (v == null || v === '') return null; if (typeof v === 'number' || isId(v)) return v; return fail(tag, 'cfgPrice', {k}); };
    const prices = () => { const p = c.prices ?? {}; if (!isMap(p) || Object.values(p).some(v => typeof v !== 'number' && !isId(v))) fail(tag, 'cfgPrices'); return p; };
    return {n, entity, price, prices, base: {header: c.header !== false, printer: str(c.printer), title: c.title === false ? false : c.title != null ? String(c.title) : null, icon: str(c.icon) || icon}};
  }
  const jobConfig = (tag, c, icon) => { const {n, entity, price, prices, base} = common(tag, c, icon);
    return {...base, energy: entity('energy'), power: entity('power'), energyPrice: price('energy_price'), prices: prices(), standard: price('default_price'), days: n('days', 10, 1, 60)}; };
  // entities whose change can alter the job list
  const jobWatch = (P, c) => (P ? [P.e.print_status, P.e.subtask_name, P.e.print_weight, P.e.print_progress, P.e.cover_image, c.energy, ...Object.values(c.prices), c.standard, c.energyPrice].filter(isId) : []);
  // ==== visual editor: the kit ================================================================================
  // The same text in all cards of https://github.com/Cataclysm; change it in one, copy it to all.
  // It draws an option editor from a list of parts, with Home Assistant's own elements (ha-form and its selectors, ha-expansion-panel,
  // the card editors). A part is a field, {grid: fields}, {panel, icon, parts}, {list, …}, {object, parts}, {cards}, {badges} or {visibility}.
  const EditorKit = (() => {
    const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const blank = v => v == null || v === '' || (Array.isArray(v) ? !v.length : isMap(v) && !Object.values(v).some(x => x !== undefined));
    const node = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
    const without = (o, ...keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));

    // ---- fields: an option, the form fields that edit it (`form`), and the way from one to the other (`read`, `write`)
    const field = (key, selector, o = {}) => ({key, keep: o.keep, form: () => [{name: key, selector, ...o}], read: v => ({[key]: v}), write: f => f[key]});
    const F = {
      field,
      text: (key, o) => field(key, {text: {}}, o),
      texts: (key, o) => F.list(field(key, {text: {multiple: true}}, o)),
      icon: (key = 'icon', o) => field(key, {icon: {}}, o),
      bool: (key, on = false, o) => field(key, {boolean: {}}, {default: on, ...o}),
      number: (key, min, max, o = {}) => field(key, {number: {min, max, mode: 'box', step: o.step ?? 1, ...(o.unit ? {unit_of_measurement: o.unit} : {})}}, o),
      entity: (key, filter, o = {}) => field(key, {entity: {...(filter ? {filter} : {}), ...(o.multiple ? {multiple: true, reorder: true} : {})}}, o),
      entities: (key, filter, o) => F.list(F.entity(key, filter, {multiple: true, ...o})),
      color: (key = 'color', o = {}) => field(key, {ui_color: {...(o.extra ? {extra_options: o.extra} : {})}}, o),
      select: (key, options, o = {}) => field(key, {select: {mode: 'dropdown', options, ...(o.multiple ? {multiple: true} : {}), ...(o.custom ? {custom_value: true} : {})}}, o),
      // states of the entity in the same form
      states: (key, o) => F.list(field(key, {state: {multiple: true}}, {context: {filter_entity: 'entity', filter_attribute: 'attribute'}, ...o})),
      // one switch for one value of an option
      only: (key, value, label = key) => ({key, form: () => [{name: key, label, selector: {boolean: {}}}], read: v => ({[key]: v === value}), write: x => (x[key] ? value : undefined)}),
      action: (key = 'tap_action', o = {}) => field(key, {ui_action: o.preset ? {default_action: o.preset} : {}}, o),
      // an entity that goes under one of several keys, by its domain: {entity: 'sensor', calendar: 'calendar'}
      source: (label, keys, o = {}) => ({key: null, form: () => [{name: 'source', label, selector: {entity: {filter: Object.values(keys).map(domain => ({domain}))}}, ...o}], read: (_, all) => ({source: Object.keys(keys).map(k => all[k]).find(Boolean)}),
        apply: (x, all) => { const k = Object.keys(keys).find(k => x.source?.startsWith(`${keys[k]}.`)); return {...(k ? {[k]: x.source} : {}), ...without(all, ...Object.keys(keys))}; }}),
      // the header options most cards share: `title: false` hides title and icon
      head: (c, ...more) => ({panel: 'header', icon: 'mdi:page-layout-header', parts: [F.off(F.text('title'), 'show_title'), ...(c.title === false ? [] : [F.icon()]), ...more]}),
      // the question before an action runs; Home Assistant's action selector has no field for it
      confirm: (key = 'tap_action') => { const id = `${key}?`; return {key, form: v => (isMap(v) && v.action && v.action !== 'none' ? [{name: id, label: 'confirm', helper: 'h_confirm', selector: {text: {}}}] : []),
        read: v => ({[id]: isMap(v?.confirmation) ? v.confirmation.text : undefined}), write: (x, old) => (x[id] ? {...old, confirmation: {...(isMap(old.confirmation) ? old.confirmation : {}), text: x[id]}} : without(old, 'confirmation'))}; },
      // an option that takes one value or a list
      list: f => ({...f, read: v => f.read(v == null ? undefined : [].concat(v)), write: (x, old) => { const v = f.write(x, old); return Array.isArray(v) && v.length === 1 && typeof old === 'string' ? v[0] : v; }}),
      // two numbers, [low, high]; the second one follows while only one is given
      pair: (key, labels, o = {}) => { const [a, b] = [0, 1].map(i => `${key}${i}`); return {key, form: () => [{grid: [a, b].map((name, i) => ({name, label: labels[i], selector: {number: {mode: 'box', step: 'any', ...o}}}))}],
        read: v => ({[a]: v?.[0], [b]: v?.[1]}), write: x => (x[a] == null && x[b] == null ? undefined : [x[a] ?? x[b], x[b] ?? x[a]])}; },
      // an option that `false` (or another value) turns off: a switch in front of it
      off: (f, label, none = false) => { const on = `${f.key}?`; return {...f,
        form: v => [{name: on, label, selector: {boolean: {}}}, ...(v === none ? [] : f.form(v))], read: v => ({...f.read(v === none ? undefined : v), [on]: v !== none}), write: (x, old) => (x[on] ? f.write(x, old) : {exact: none})}; },
      // true or false, where true is "as if not set"
      flag: (key, label) => ({key, form: () => [{name: key, label: label || key, selector: {boolean: {}}}], read: v => ({[key]: v !== false}), write: x => (x[key] ? undefined : false)}),
      // a number or an entity: two fields, the one filled last counts
      either: (key, number, filter) => { const id = `${key}@`; return {key,
        form: () => [{grid: [{name: key, selector: {number: {min: 0, mode: 'box', step: 'any', ...number}}}, {name: id, label: `${key}_entity`, selector: {entity: filter ? {filter} : {}}}]}],
        read: v => (typeof v === 'string' && isNaN(v) ? {[id]: v} : {[key]: v == null ? undefined : +v}), write: (x, old) => (x[id] && (x[key] == null || typeof old !== 'string') ? x[id] : x[key])}; },
      // entity ids and patterns (`sensor.*_battery`, `/…/`): a picker and a list of texts
      patterns: (key, filter, helper = 'h_patterns') => { const more = `${key}*`, id = /^[a-z_]+\.[a-z0-9_]+$/; return {key,
        form: () => [{name: key, selector: {entity: {multiple: true, ...(filter ? {filter} : {})}}}, {name: more, label: `${key}_patterns`, helper, selector: {text: {multiple: true}}}],
        read: v => { const L = [].concat(v ?? []).map(String); return {[key]: L.filter(x => id.test(x)), [more]: L.filter(x => !id.test(x))}; }, write: x => [...(x[key] || []), ...(x[more] || []).filter(Boolean)]}; },
      // what no other field covers, as YAML
      rest: (label, ...known) => ({key: null, form: () => [{name: '*', label, selector: {object: {}}}], read: (_, all) => ({'*': without(all, ...known)}),
        apply: (x, all) => ({...Object.fromEntries(Object.entries(all).filter(([k]) => known.includes(k))), ...(isMap(x['*']) ? x['*'] : {})})}),
    };
    const flat = fields => fields.flatMap(f => f.grid || [f]);

    // ---- views: each has an element, update(part, value, set), and passes on Home Assistant's state
    const VIEWS = {
      fields(ed) {
        let fields, value, data, set;
        const el = node('ha-form', {computeLabel: s => s.label ?? '', computeHelper: s => s.helper});
        const labelled = s => (s.grid ? {type: 'grid', name: '', schema: s.grid.map(labelled)} : {...s, label: ed.t(s.label || s.name), helper: s.helper ? ed.t(s.helper) : ed.has(`h_${s.label || s.name}`) ? ed.t(`h_${s.label || s.name}`) : undefined});
        const names = f => f.form(value[f.key]).flatMap(s => s.grid || [s]).map(s => s.name);
        el.addEventListener('value-changed', ev => {
          ev.stopPropagation();
          const now = ev.detail.value; let out = {...value};
          for (const f of flat(fields)) {
            if (names(f).every(n => same(now[n], data[n]))) continue;
            if (f.apply) { out = f.apply(now, out); continue; }
            const v = f.write(now, value[f.key]), s = f.form(value[f.key])[0];
            // a switch or choice back at its default needs no line in the configuration
            if (isMap(v) && 'exact' in v) out[f.key] = v.exact;
            else if ((blank(v) && !f.keep) || (typeof v !== 'number' && v === s.default)) delete out[f.key]; else out[f.key] = v;
          }
          set(out);
        });
        return {el, hass: h => { el.hass = h; }, update(part, v, s) {
          fields = part.fields; value = v; set = s;
          data = Object.assign({}, ...flat(fields).map(f => f.read(v[f.key], v)));
          el.schema = fields.flatMap(f => (f.grid ? [{type: 'grid', name: '', schema: f.grid.flatMap(g => g.form(v[g.key])).map(labelled)}] : f.form(v[f.key]).map(labelled)));
          el.data = data; el.hass = ed.hass;
        }};
      },
      // a panel to unfold; what is in it is made when it opens
      panel(ed) {
        const box = node('div', {className: 'in'}), icon = node('ha-icon', {slot: 'leading-icon'}), el = node('ha-expansion-panel', {outlined: true}, icon, box);
        let inner, args;
        const fill = () => { inner ||= group(ed, box); inner.update(...args); };
        el.addEventListener('expanded-will-change', ev => { if (ev.target === el && ev.detail.expanded) fill(); });
        return {el, icon, hass: h => inner?.hass(h), update(part, value, set) {
          el.header = part.title ?? ed.t(part.panel); el.secondary = part.secondary || ''; icon.icon = part.icon; icon.hidden = !part.icon;
          args = [part.parts, value, set];
          if (part.open && !inner) { el.expanded = true; fill(); } else if (inner) fill();
        }};
      },
      // an option that holds options of its own
      object(ed) { const el = node('div', {className: 'in'}), inner = group(ed, el);
        return {el, hass: inner.hass, update(part, value, set) { inner.update(part.parts, isMap(value[part.object]) ? value[part.object] : {}, v => set(blank(v) ? without(value, part.object) : {...value, [part.object]: v})); }}; },
      // a list of entries, each a panel; also for maps ({id: options}), where `id` names the field with the key.
      // A new entry that is not complete yet (`need`) stays here and out of the configuration; `found`: incomplete ones that were in it already stay
      list(ed) {
        const label = node('div', {className: 'label'}), help = node('div', {className: 'help'}), rows = node('div', {className: 'rows'}), adder = node('div');
        const sort = node('ha-sortable', {handleSelector: '.handle', draggableSelector: '.row'}, rows), el = node('div', {className: 'list'}, label, help, sort, adder);
        let part, value, set, items = null, sent, panels = [], open = -1, add, found = new WeakSet();
        const wide = x => (isMap(x) ? x : {[part.main]: x}), narrow = x => (part.main && !part.id && isMap(x) && Object.keys(x).length === 1 && x[part.main] !== undefined ? x[part.main] : x);
        const load = v => (v == null ? (part.preset?.() ?? []) : part.id ? Object.entries(v).map(([k, o]) => ({[part.id]: k, ...(part.scalar ? {[part.scalar]: o} : o)})) : [].concat(v)).map(wide);
        const save = () => { const done = items.filter(x => !part.need || part.need(x) || found.has(x));
          return !part.id ? done.map(narrow) : Object.fromEntries(done.filter(x => !blank(x[part.id])).map(x => [x[part.id], part.scalar ? x[part.scalar] : without(x, part.id)])); };
        const commit = () => { const all = save(), old = value[part.list], single = !part.id && all.length === 1 && old != null && !Array.isArray(old), v = blank(all) && !part.keep ? undefined : single ? all[0] : all; sent = JSON.stringify(v); draw();
          if (!same(v, value[part.list])) set(v === undefined ? without(value, part.list) : {...value, [part.list]: v}); };
        const insert = x => { items = [...items, x]; open = items.length - 1; panels.forEach(p => { p.el.expanded = false; }); commit(); };
        sort.addEventListener('item-moved', ev => { ev.stopPropagation(); const {oldIndex, newIndex} = ev.detail, L = [...items]; L.splice(newIndex, 0, ...L.splice(oldIndex, 1)); items = L; reset(); commit(); });
        const reset = () => { panels = []; rows.replaceChildren(); open = -1; };
        function draw() {
          while (panels.length > items.length) panels.pop().row.remove();
          items.forEach((x, i) => {
            let p = panels[i];
            if (!p) {
              p = VIEWS.panel(ed);
              const drop = node('ha-icon-button', {slot: 'icons', label: ed.t('remove')}, node('ha-icon', {icon: 'mdi:delete'}));
              drop.addEventListener('click', ev => { ev.stopPropagation(); items = items.filter((_, k) => k !== i); reset(); commit(); });
              p.el.prepend(node('ha-icon', {slot: 'leading-icon', className: 'handle', icon: 'mdi:drag', title: ed.t('move')})); p.el.append(drop);
              p.row = node('div', {className: 'row'}, p.el);
              panels.push(p); rows.append(p.row);
            }
            p.update({title: part.title(x, ed.hass) || ed.t('new_entry'), secondary: part.secondary?.(x, ed.hass), icon: part.icon?.(x, ed.hass), parts: part.parts, open: i === open}, x, v => { if (found.has(x) && !part.need(v)) found.add(v); items = items.map((y, k) => (k === i ? v : y)); commit(); });
          });
          sort.disabled = items.length < 2 || !!part.id;
          rows.classList.toggle('fixed', sort.disabled);
        }
        return {el, hass: h => { for (const p of panels) p.hass(h); add?.hass(h); }, update(p, v, s) {
          part = p; value = v; set = s;
          label.textContent = ed.t(p.label || p.list); help.textContent = p.help ? ed.t(p.help) : ''; help.hidden = !p.help;
          const now = JSON.stringify(v[p.list]);
          if (!items || now !== sent || (now === undefined && p.preset && !items.length)) { const L = load(v[p.list]); if (items?.length !== L.length) reset(); items = L; sent = now; for (const x of L) if (part.need && !part.need(x)) found.add(x); }
          draw();
          if (p.types) { add ||= VIEWS.fields(ed); if (!add.el.isConnected) adder.replaceChildren(add.el); const pick = () => add.update({fields: [F.select('add', part.types, {label: part.add || 'add'})]}, {}, x => { if (x.add) { insert(part.make(x.add)); pick(); } }); pick(); }
          else if (!adder.firstChild) { const b = node('ha-button', {appearance: 'filled', size: 's'}, node('ha-icon', {slot: 'start', icon: 'mdi:plus'}), ed.t(p.add || 'add')); b.addEventListener('click', () => insert(part.make?.() ?? {})); adder.append(b); }
        }};
      },
      // cards in this card: Home Assistant's editor of the vertical stack. `single`: one card, which becomes a row when a second is added
      cards(ed) {
        const label = node('div', {className: 'label'}), el = node('div', {className: 'list'}, label);
        let part, value, set, stack;
        const cards = () => { const c = value[part.cards]; return part.single ? (c ? [c] : []) : c || []; };
        const feed = () => { if (!stack) return; stack.hass = ed.hass; stack.lovelace = ed.lovelace; if (!same(cards(), stack._shown)) { stack._shown = cards(); if (stack._selectedCard >= cards().length) stack._selectedCard = 0; stack.setConfig({type: 'vertical-stack', cards: cards()}); } };
        haEditor('vertical-stack', {cards: []}).then(e => { if (!e) return;
          stack = e; stack._schema = [];                           // without the stack's own title
          stack.addEventListener('config-changed', ev => { ev.stopPropagation(); const L = ev.detail.config.cards || [];
            if (same(L, cards())) return;
            stack._shown = part.single && L.length > 1 ? null : L;
            const v = !part.single ? L : L.length > 1 ? {type: 'horizontal-stack', cards: L} : L[0];
            set(v === undefined ? without(value, part.cards) : {...value, [part.cards]: v}); });
          el.append(stack); feed(); });
        return {el, hass: () => feed(), update(p, v, s) { part = p; value = v; set = s; label.textContent = ed.t(p.label || p.cards); feed(); }};
      },
      // the badges of Home Assistant's heading card
      badges(ed) {
        const label = node('div', {className: 'label'}), list = node('hui-heading-badges-editor'), el = node('div', {className: 'list'}, label, list);
        let part, value, set;
        const put = L => set(L.length ? {...value, [part.badges]: L} : without(value, part.badges));
        list.addEventListener('heading-badges-changed', ev => { ev.stopPropagation(); put(ev.detail.badges); });
        list.addEventListener('edit-heading-badge', ev => { ev.stopPropagation(); const i = ev.detail.index;
          el.dispatchEvent(new CustomEvent('edit-sub-element', {bubbles: true, composed: true, detail: {type: 'heading-badge', config: value[part.badges][i], saveConfig: c => put(value[part.badges].map((b, k) => (k === i ? c : b)))}})); });
        return {el, hass: h => { list.hass = h; }, update(p, v, s) { part = p; value = v; set = s; label.textContent = ed.t(p.label || p.badges); list.hass = ed.hass; if (!same(list.badges, v[p.badges] || [])) list.badges = v[p.badges] || []; }};
      },
      // conditions, as on any card
      visibility(ed) {
        const v = node('hui-card-visibility-editor'), el = node('div', {}, v);
        let set;
        v.addEventListener('value-changed', ev => { ev.stopPropagation(); set(ev.detail.value); });
        return {el, hass: h => { v.hass = h; }, update(p, x, s) { set = s; v.hass = ed.hass; v.config = x; }};
      },
    };
    const kindOf = p => ['panel', 'object', 'list', 'cards', 'badges', 'visibility'].find(k => p[k] !== undefined) || 'fields';
    // several parts below each other; fields that follow each other share a form
    function group(ed, box) {
      let views = [];
      return {hass: h => { for (const v of views) v.hass(h); }, update(parts, value, set) {
        const runs = [];
        for (const p of (typeof parts === 'function' ? parts(value) : parts).filter(Boolean)) {
          const kind = kindOf(p), last = runs[runs.length - 1];
          if (kind !== 'fields') runs.push({kind, id: `${kind}:${p[kind]}`, part: p}); else if (last?.kind === 'fields') last.part.fields.push(p); else runs.push({kind, id: 'fields', part: {fields: [p]}});
        }
        views = runs.map((r, i) => (views[i]?.id === r.id ? views[i] : Object.assign(VIEWS[r.kind](ed), {id: r.id})));
        runs.forEach((r, i) => { if (r.kind !== 'fields' && r.kind !== 'panel') views[i].el.dataset.option = r.kind === 'visibility' ? r.kind : r.part[r.kind]; });
        views.forEach((v, i) => { if (box.children[i] !== v.el) box.insertBefore(v.el, box.children[i] || null); });
        while (box.children.length > views.length) box.lastElementChild.remove();
        views.forEach((v, i) => v.update(runs[i].part, value, set));
      }};
    }

    // Home Assistant loads its editors when they are needed: ask a card of its own for its editor
    async function haEditor(type, config) {
      try { const h = await window.loadCardHelpers(); h.createCardElement({type, ...config}); await customElements.whenDefined(`hui-${type}-card`);
        return await customElements.get(`hui-${type}-card`).getConfigElement(); } catch (e) { return null; }
    }
    let ready, loaded = false;
    const load = () => (ready ||= haEditor('heading', {heading: ''}).then(() => { loaded = true; }));

    const TEXT = {
      en: {add: 'Add', remove: 'Remove', move: 'Move', new_entry: 'New entry', name: 'Name', title: 'Title', icon: 'Icon', color: 'Colour', entity: 'Entity', entities: 'Entities', tap_action: 'Tap action', confirm: 'Ask first', h_confirm: 'The question shown before the action runs.', show_title: 'Show title', header: 'Header',
        h_patterns: '* stands for any text, /…/ is a regular expression.', h_wildcards: '* stands for any text.'},
      de: {add: 'Hinzufügen', remove: 'Entfernen', move: 'Verschieben', new_entry: 'Neuer Eintrag', name: 'Name', title: 'Titel', icon: 'Symbol', color: 'Farbe', entity: 'Entität', entities: 'Entitäten', tap_action: 'Aktion beim Tippen', confirm: 'Nachfrage', h_confirm: 'Diese Frage erscheint, bevor die Aktion ausgeführt wird.', show_title: 'Titel anzeigen', header: 'Kopf',
        h_patterns: '* steht für beliebigen Text, /…/ ist ein regulärer Ausdruck.', h_wildcards: '* steht für beliebigen Text.'},
    };
    const CSS = `:host, .in, .list { display:flex; flex-direction:column; } :host, .in { gap:24px; } .in { padding:12px 0; } .list { gap:8px; }
.label { font-size:14px; font-weight:500; color:var(--primary-text-color); } .help { font-size:12px; color:var(--secondary-text-color); } [hidden] { display:none !important; }
.rows { display:flex; flex-direction:column; gap:8px; } .handle { cursor:grab; color:var(--secondary-text-color); } .fixed .handle { display:none; } ha-icon[slot=leading-icon] { margin-inline-end:8px; color:var(--secondary-text-color); }
ha-expansion-panel { --expansion-panel-summary-padding:0 8px; --expansion-panel-content-padding:0 12px; } ha-icon-button { color:var(--secondary-text-color); } ha-icon-button ha-icon { display:flex; }`;

    // defines the editor element of a card. parts(config, t, hass) lists what it shows; texts: {en: {…}, de: {…}}
    function define(tag, parts, texts) {
      class CardEditor extends HTMLElement {
        static texts = {en: {...TEXT.en, ...texts.en}, de: {...TEXT.de, ...texts.de}};
        constructor() { super(); this.attachShadow({mode: 'open'}).append(node('style', {textContent: CSS})); this._box = this.shadowRoot; }
        has(k) { return k in texts.en || k in TEXT.en; }
        t(k) { const l = String(this._hass?.locale?.language || this._hass?.language || 'en').toLowerCase().split(/[-_]/)[0]; return texts[l]?.[k] ?? TEXT[l]?.[k] ?? texts.en[k] ?? TEXT.en[k] ?? k; }
        setConfig(c) { this._config = c; this._draw(); }
        set hass(h) { const first = !this._hass; this._hass = h; if (first) this._draw(); else this._group?.hass(h); }
        get hass() { return this._hass; }
        set lovelace(l) { this._lovelace = l; this._group?.hass(this._hass); }
        get lovelace() { return this._lovelace; }
        _draw() {
          if (!loaded) { load().then(() => this._draw()); return; }
          if (!this._config || !this._hass) return;
          if (!this._group) { const box = node('div', {className: 'in'}); box.style.padding = 0; this._box.append(box); this._group = group(this, box); }
          this._group.update(parts(this._config, k => this.t(k), this._hass), this._config, c => {
            this._config = c;
            this.dispatchEvent(new CustomEvent('config-changed', {bubbles: true, composed: true, detail: {config: c}}));
            this._draw();
          });
        }
      }
      if (!customElements.get(tag)) customElements.define(tag, CardEditor);
      return () => document.createElement(tag);
    }
    // a colour as Home Assistant's colour picker writes it ("deep-purple") or any CSS colour
    const NAMED = /^(primary|accent|red|pink|(deep-)?purple|indigo|(light-)?blue|cyan|teal|(light-)?green|lime|yellow|amber|(deep-)?orange|brown|(light-|dark-|blue-)?grey|black|white)$/;
    const color = c => (NAMED.test(c) ? `var(--${c}-color, ${c})` : c);
    return {F, define, color};
  })();
  const editors = (() => {
    const {F, define} = EditorKit, sensor = dc => ({domain: 'sensor', ...(dc ? {device_class: dc} : {})});
    // the printers, by name. With one printer there is nothing to choose
    const which = (c, h) => { const L = scan(h).printers; return L.length > 1 || c.printer ? [F.select('printer', L.map(value => ({value, label: h.devices?.[value]?.name_by_user || h.devices?.[value]?.name || value})), {custom: true})] : []; };
    const price = [F.either('default_price', {}, sensor()), {list: 'prices', id: 'filament', scalar: 'price', help: 'h_prices', add: 'add_price', make: () => ({}), need: x => x.filament && x.price != null && x.price !== '', title: x => x.filament,
      secondary: (x, h) => (typeof x.price === 'string' ? h.states[x.price]?.attributes?.friendly_name || x.price : x.price), parts: [F.text('filament'), F.either('price', {}, sensor())]}];
    const job = [F.entity('energy', sensor('energy')), F.entity('power', sensor('power')), F.either('energy_price', {}, sensor()), {panel: 'prices_panel', icon: 'mdi:currency-eur', parts: price}, F.number('days', 1, 60, {default: 10})];
    const low = F.number('low', 0, 100, {unit: '%', default: 20}), stock = F.entity('inventory', {domain: 'sensor', integration: 'bambu_lab'}), show = F.flag('header', 'show_header');
    const head = c => F.head(c, show);
    // what a click on a job opens: the dialog (not set), a path or hash, or nothing
    const details = t => ({key: 'details', form: v => [{name: 'details', required: true, selector: {select: {mode: 'dropdown', options: ['dialog', 'path', 'none'].map(value => ({value, label: t(`d_${value}`)}))}}},
        ...(v && v !== 'dialog' ? [{name: 'details_path', helper: 'h_details_path', selector: {navigation: {}}}] : [])],
      read: v => ({details: v === false ? 'none' : !v || v === 'dialog' ? 'dialog' : 'path', details_path: v && v !== 'dialog' ? v : undefined}),
      write: (x, v) => (x.details === 'none' ? {exact: false} : x.details === 'dialog' ? undefined : x.details_path && x.details_path !== 'dialog' ? x.details_path : v && v !== 'dialog' ? v : '#print-job')});
    const UNITS = [1, 2, 3, 4, ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => `HT ${n}`)];
    const units = {...F.select('units', UNITS.map(u => ({value: String(u), label: `AMS ${u}`})), {multiple: true, custom: true}), read: v => ({units: [].concat(v ?? []).map(String)}), write: x => (x.units || []).map(u => (/^\d+$/.test(u) ? +u : u))};
    const texts = {
      en: {printer: 'Printer', energy: 'Energy meter of the printer', h_energy: 'Usually its smart plug.', power: 'Power of the printer', h_power: 'For the curve in the details.', energy_price: 'Price per kWh', h_energy_price: 'Empty: from the Energy dashboard.', energy_price_entity: 'or from an entity', prices_panel: 'Filament prices', default_price: 'Price per kg', default_price_entity: 'or from an entity',
        prices: 'Prices by filament', h_prices: 'Filaments that cost something else.', add_price: 'Add filament', filament: 'Filament', h_filament: 'For example PLA Matte, or PETG for every PETG.', price: 'Price per kg', price_entity: 'or from an entity', days: 'Days to look back', height: 'Height of the list', h_height: 'More jobs scroll.', show_header: 'Show the header',
        details: 'Tap on a job', d_dialog: 'Opens the details', d_path: 'Goes to a view or pop-up', d_none: 'Does nothing', details_path: 'View or #pop-up', h_details_path: 'Put the card "Bambu Print Job Details" there.',
        groups: 'Groups', h_groups: 'Frames units that belong together.', add_group: 'Add group', units: 'Units', external: 'Show the external spools', low: 'Nearly empty below', stock_path: 'Link to the filament stock', inventory: 'Filament inventory', h_inventory: 'Empty: found by itself.'},
      de: {printer: 'Drucker', energy: 'Energiezähler des Druckers', h_energy: 'Meist seine Steckdose.', power: 'Leistung des Druckers', h_power: 'Für die Kurve in den Details.', energy_price: 'Preis pro kWh', h_energy_price: 'Leer: aus dem Energie-Dashboard.', energy_price_entity: 'oder aus einer Entität', prices_panel: 'Filamentpreise', default_price: 'Preis pro kg', default_price_entity: 'oder aus einer Entität',
        prices: 'Preise nach Filament', h_prices: 'Filamente, die etwas anderes kosten.', add_price: 'Filament hinzufügen', filament: 'Filament', h_filament: 'Zum Beispiel PLA Matte, oder PETG für jedes PETG.', price: 'Preis pro kg', price_entity: 'oder aus einer Entität', days: 'Tage im Rückblick', height: 'Höhe der Liste', h_height: 'Weitere Drucke erreicht man durch Scrollen.', show_header: 'Kopf anzeigen',
        details: 'Tippen auf einen Druck', d_dialog: 'Öffnet die Details', d_path: 'Geht zu einer Ansicht oder einem Pop-up', d_none: 'Tut nichts', details_path: 'Ansicht oder #Pop-up', h_details_path: 'Dorthin gehört die Karte „Bambu Print Job Details“.',
        groups: 'Gruppen', h_groups: 'Umrahmt Einheiten, die zusammengehören.', add_group: 'Gruppe hinzufügen', units: 'Einheiten', external: 'Externe Spulen anzeigen', low: 'Fast leer unter', stock_path: 'Link zum Filamentbestand', inventory: 'Filamentbestand', h_inventory: 'Leer: findet sich selbst.'},
    };
    return {
      jobs: define(`${JOBS}-editor`, (c, t, h) => [...which(c, h), ...job, F.number('height', 60, 4000, {unit: 'px'}), details(t), head(c)], texts),
      job: define(`${JOB}-editor`, (c, t, h) => [...which(c, h), ...job, {panel: 'header', icon: 'mdi:page-layout-header', parts: [F.text('title', {helper: 'h_job_title'}), F.icon(), show]}], {en: {...texts.en, h_job_title: 'Empty: no header.'}, de: {...texts.de, h_job_title: 'Leer: kein Kopf.'}}),
      ams: define(`${AMS}-editor`, (c, t, h) => [...which(c, h), {list: 'groups', help: 'h_groups', add: 'add_group', make: () => ({units: []}), need: x => x.units?.length, title: x => x.name || (x.units || []).join(', '), parts: [F.text('name'), units]},
        F.flag('external'), low, F.field('stock_path', {navigation: {}}), stock, head(c)], texts),
      hotends: define(`${HOT}-editor`, (c, t, h) => [...which(c, h), head(c)], texts),
      stock: define(`${STOCK}-editor`, c => [stock, low, ...price, head(c)], texts),
    };
  })();

  // ==== print jobs ============================================================================================
  class PrintJobsCard extends BaseCard {
    static getConfigElement() { return editors.jobs(); }
    static TITLE = 'jobs'; static TICK = true;
    static CSS = `
.jb { display:grid; grid-template-columns:30px minmax(0,1fr) 126px 72px 64px 80px 64px; align-items:center; column-gap:12px; padding:6px 8px; border-radius:10px; font-size:13px; line-height:16px; color:var(--primary-text-color); font-variant-numeric:tabular-nums; }
.nk .jb { grid-template-columns:30px minmax(0,1fr) 126px 72px 64px; } .nk .k { display:none; }
.ne .jb { grid-template-columns:30px minmax(0,1fr) 126px 72px 64px 64px; } .ne .en { display:none; }
.nc .jb { grid-template-columns:30px minmax(0,1fr) 126px 72px 64px 80px; } .nc .co { display:none; }
.jb > ha-icon { --mdc-icon-size:18px; color:var(--secondary-text-color); justify-self:center; }
.jb.ok > ha-icon { color:var(--success-color, #66bb6a); } .jb.bad > ha-icon { color:var(--_e); }
.jb[data-job]:hover { background:color-mix(in srgb, var(--primary-text-color, #fff) 5%, transparent); }
.jb.run { background:var(--_ab); } .jb.run > ha-icon { color:var(--_a); }
.jb .n { min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.pi { position:relative; width:30px; height:30px; margin:-4px 0; }
.pi img { width:30px; height:30px; border-radius:6px; object-fit:contain; background:${layer(95)}; display:block; }
.pi ha-icon { position:absolute; right:-5px; bottom:-5px; --mdc-icon-size:14px; display:inline-flex; border-radius:50%; background:var(--_s); color:var(--secondary-text-color); }
.jb.bad .pi ha-icon { color:var(--_e); } .jb.run .pi ha-icon { color:var(--_a); }
.jb .c { white-space:nowrap; text-align:right; } .jb .c.s { color:var(--secondary-text-color); }
.jb.th { position:relative; padding-top:0; padding-bottom:4px; margin-bottom:4px; } .jb.th > * { ${LABEL} }
.jb.th::after { content:''; position:absolute; left:0; right:0; bottom:-3px; border-top:1px solid ${LINE}; }
.jbs { overflow-y:auto; scrollbar-width:thin; }
.w .note { padding:6px 8px 0; }
@container (max-width:560px) { .w .jbw .jb { grid-template-columns:30px minmax(0,1fr) 72px 56px; } .w .jbw.nk .jb { grid-template-columns:30px minmax(0,1fr) 64px 56px; } .w .jbw.ne .jb, .w .jbw.nc .jb { grid-template-columns:30px minmax(0,1fr) 72px; }
  .jbw:not(.nk) .d, .jbw.nk .dd { display:none; } }
`;
    _normalize(c) {
      const {n} = common(JOBS, c), d = c.details ?? 'dialog';
      return {...jobConfig(JOBS, c, 'mdi:history'), details: d === false ? false : str(d) || 'dialog', height: c.height == null ? null : n('height', 358, 60, 4000), raw: c};
    }
    _watch(P, h) { return jobWatch(P, this._cfg); }
    _html(h, P, c) {
      const S = jobStore(h, P, c, this), list = jobList(h, P, S), X = this._t, lang = langOf(h), money = v => (v === null ? '' : fmtMoney(h, v));
      const noE = !c.energy, noC = !!list && list.every(j => j.cost === null), cls = noE && noC ? 'nk' : noE ? 'ne' : noC ? 'nc' : '';
      const rows = (list || []).map((j, i) => {
        const pic = picture(h, P, j, i === 0, this), si = j.running ? 'mdi:printer-3d' : j.ok ? 'mdi:check-circle' : 'mdi:close-circle', name = j.name || X('untitled');
        const tip = `${name}${j.running ? ` (${X('running')})` : j.ok ? '' : ` (${X('aborted')})`}`;
        const split = [j.energyCost !== null ? `${X('energy')} ${money(j.energyCost)}` : '', j.filamentCost !== null ? `${X('filament')} ${money(j.filamentCost)}` : ''].filter(Boolean).join(' · ');
        return `<div class="jb ${j.running ? 'run' : j.ok ? 'ok' : 'bad'}"${c.details ? ` data-job="${j.start}" tabindex="0" role="button"` : ''} title="${esc(tip)}">
          ${pic ? `<span class="pi"><img src="${esc(pic)}" alt="" loading="lazy">${j.ok ? '' : `<ha-icon icon="${si}"></ha-icon>`}</span>` : `<ha-icon icon="${si}"></ha-icon>`}
          <span class="n">${esc(name)}</span><span class="c s d dd">${esc(`${fmtDay(h, j.start)} ${fmtTime(h, j.start)}`)}</span><span class="c s d">${fmtDur(j.minutes).join(' ')}</span><span class="c d">${j.grams === null ? '–' : `${j.estimated ? '~' : ''}${fmtG(h, j.grams)} g`}</span>
          <span class="c k en">${j.kwh !== null ? `${fmtKwh(h, j.kwh)} kWh` : '–'}</span><span class="c s k co" title="${esc(split)}">${esc(money(j.cost))}</span></div>`; }).join('');
      const sum = k => (list || []).reduce((a, j) => a + (j[k] || 0), 0), g = sum('grams'), k = sum('kwh'), m = sum('cost');
      // an error shows only while there is nothing to list; with a list on screen the retry runs quietly
      const meta = !list ? (S.err ? {text: errText(lang, S.err), color: 'var(--error-color, #ff6b6b)'} : {text: X('loading')})
        : {text: [g ? `${fmtNum(h, g / 1000, 2)} kg` : '', noE ? '' : `${fmtNum(h, k, 1)} kWh`, m ? money(m) : ''].filter(Boolean).join(' · ')};
      return `${this._header(meta.text ? [meta] : [])}<div class="jbw ${cls}">
        <div class="jb th"><span></span><span>${X('job')}</span><span class="c d dd">${X('start')}</span><span class="c d">${X('duration')}</span><span class="c d">${X('filament')}</span><span class="c k en">${X('energy')}</span><span class="c k co">${X('cost')}</span></div>
        <div class="jbs" style="${c.height ? `height:${c.height}px` : 'max-height:358px'}">${rows || (list ? `<div class="note">${X('noJobs')}</div>` : '')}</div></div>`;
    }
    // a job was picked: tell the detail cards, then open them
    _open(start) {
      const h = this._hass, P = printer(h, this._cfg.printer), {details, raw} = this._cfg;
      SELECTED.set(P.id, start);
      redrawDetails();
      if (details !== 'dialog') { this._act({action: 'navigate', navigation_path: details}); return; }
      const d = document.createElement('dialog'), x = document.createElement('button'), c = document.createElement(JOB);
      d.style.cssText = 'padding:0;border:0;background:none;color:inherit;width:min(640px, 94vw);max-height:90vh;overflow:auto;border-radius:var(--ha-card-border-radius, 12px)';
      x.textContent = '✕'; x.setAttribute('aria-label', this._t('close'));
      x.style.cssText = 'position:absolute;top:14px;right:14px;z-index:1;width:32px;height:32px;border:0;border-radius:50%;background:none;color:var(--primary-text-color);font-size:16px;cursor:pointer';
      const {type, title, icon, height, details: _, ...rest} = raw;
      c.setConfig({...rest, dialog: true}); c.hass = h;
      this._dialog = c;
      d.append(x, c); x.addEventListener('click', () => d.close()); d.addEventListener('click', e => { if (e.target === d) d.close(); });
      d.addEventListener('close', () => { this._dialog = null; d.remove(); });
      // more-info opens behind a modal dialog: close this one first
      c.addEventListener('hass-more-info', e => { e.stopPropagation(); d.close(); this._act({action: 'more-info', entity: e.detail.entityId}); });
      this.shadowRoot.append(d); d.showModal();
    }
    set hass(hass) { super.hass = hass; if (this._dialog) this._dialog.hass = hass; }
    get hass() { return super.hass; }
  }

  // ==== one print job =========================================================================================
  // what the printer reported for the job, from the recorder. Fetched once per job, a running one every minute
  const DETAIL = new Map(), ALIVE = new Set();
  const redrawDetails = () => { for (const c of ALIVE) if (c.isConnected) c._render(); else ALIVE.delete(c); };
  class PrintJobCard extends BaseCard {
    static getConfigElement() { return editors.job(); }
    static TITLE = 'details'; static TICK = true;
    static CSS = `
.jph { display:flex; align-items:center; gap:14px; margin:0 0 16px; } .dlg .jph { padding-right:36px; } .dlg { padding-top:4px; }
.jph img { width:56px; height:56px; border-radius:8px; object-fit:contain; background:color-mix(in srgb, var(--primary-text-color, #fff) 4%, transparent); flex:none; cursor:zoom-in; transition:transform .15s ease; } .jph img:hover { transform:scale(1.06); }
.jpn { font-size:16px; color:var(--primary-text-color); overflow:hidden; overflow-wrap:anywhere; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
.jps { font-size:12px; color:var(--secondary-text-color); margin-top:2px; } .jps .ok { color:var(--success-color, #66bb6a); } .jps .bad { color:var(--_e); } .jps .run { color:var(--_a); }
.kp { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:8px; margin:0 0 16px; } @container (max-width:520px) { .kp { grid-template-columns:repeat(2, minmax(0,1fr)); } }
.kt { padding:10px 12px; border-radius:10px; background:color-mix(in srgb, var(--primary-text-color, #fff) 4%, transparent); min-width:0; }
.kl { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--secondary-text-color); } .kl ha-icon { --mdc-icon-size:16px; display:inline-flex; }
.kv { font-size:24px; font-weight:300; line-height:30px; margin-top:4px; color:var(--primary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; } .kv small { font-size:12px; line-height:1; color:var(--secondary-text-color); margin-left:3px; }
.ks { font-size:12px; line-height:16px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-variant-numeric:tabular-nums; }
.cp { display:inline-flex; align-items:center; gap:2px; height:16px; vertical-align:top; } .cp ha-icon { --mdc-icon-size:13px; display:inline-flex; }
.blk + .blk { margin-top:14px; } .li.fu i { width:12px; height:12px; border-radius:50%; justify-self:center; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color, #fff) 25%, transparent); } .li.fu .at { font-size:11px; margin-left:6px; }
.gr { position:relative; height:56px; margin-top:6px; } .gr svg { display:block; width:100%; height:100%; overflow:visible; }
.gx { display:flex; justify-content:space-between; font-size:11px; color:var(--secondary-text-color); margin-top:4px; font-variant-numeric:tabular-nums; }
.sub .sr { letter-spacing:0; text-transform:none; font-weight:400; }
`;
    constructor() {
      super();
      // the value under the pointer stands in the graph's label
      const say = t => { const e = this.shadowRoot.querySelector('.gr')?.parentNode.querySelector('.sr'); if (e && e.textContent !== t) e.textContent = t; };
      this.shadowRoot.addEventListener('mousemove', ev => { const g = ev.target.closest?.('.gr'), p = this._plot; if (!g || !p) { if (p) say(p.max); return; }
        const r = g.getBoundingClientRect(), i = Math.max(0, Math.min(p.ys.length - 1, Math.floor((ev.clientX - r.left) / r.width * p.ys.length))), y = p.ys[i];
        say(`${fmtTime(this._hass, p.from + (i + .5) * p.step)} · ${y === null ? '–' : `${fmtNum(this._hass, y)} W`}`); });
      this.addEventListener('mouseleave', () => { if (this._plot) say(this._plot.max); });
    }
    _normalize(c) { return {...jobConfig(JOB, {title: false, ...c}, 'mdi:printer-3d'), dialog: c.dialog === true}; }
    _watch(P) { return jobWatch(P, this._cfg); }
    connectedCallback() { ALIVE.add(this); super.connectedCallback(); }
    _html(h, P, c) {
      const X = this._t, S = jobStore(h, P, c, this), list = jobList(h, P, S), head = c.dialog ? '' : this._header([]);
      if (!list) return `${head}<div class="note${S.err ? ' e' : ''}">${esc(S.err ? errText(langOf(h), S.err) : X('loading'))}</div>`;
      const j = list.find(x => x.start === SELECTED.get(P.id)) || list[0];
      if (!j) return `${head}<div class="note">${X('noJob')}</div>`;
      // other cards on the page can follow the job on show, e.g. a graph of its time span
      const shown = `${j.start}|${j.end}`;
      if (shown !== this._shown) { this._shown = shown; window.dispatchEvent(new CustomEvent('bambu-print-job', {detail: {printer: P.id, start: j.start, end: j.end, name: j.name}})); }
      const E = P.e, end = j.end ?? Date.now(), D = this._load(h, P, c, j), rows = D.h || {};
      const last = (r, t = end + 6e4) => { let v = null; for (const x of r || []) { if (T(x) > t) break; if (!GONE.includes(x.s)) v = {s: x.s, a: x.a || v?.a}; } return v; };
      const hv = k => last(rows[E[k]])?.s ?? null, nv = k => toNum(hv(k)), money = v => fmtMoney(h, v);
      const pic = picture(h, P, j, j === list[0], this), name = j.name || X('untitled');
      const [cls, txt] = j.running ? ['run', X('running')] : j.ok ? ['ok', X('done')] : ['bad', X('aborted')];
      const tile = (icon, label, v, unit, sub) => `<div class="kt"><div class="kl"><ha-icon icon="${icon}"></ha-icon>${label}</div><div class="kv">${v ?? '–'}${v != null && unit ? `<small>${esc(unit)}</small>` : ''}</div><div class="ks">${sub || '&nbsp;'}</div></div>`;
      const hrs = (end - j.start) / 36e5, len = nv('print_length'), [dv, du] = fmtDur(j.minutes);
      const costPart = (icon, t, v) => (v === null ? '' : `<span class="cp" title="${t}"><ha-icon icon="${icon}"></ha-icon>${esc(money(v))}</span>`);
      const tiles = tile('mdi:timer-outline', X('duration'), dv, du, `${fmtTime(h, j.start)} – ${j.running ? X('now') : fmtTime(h, end)}`)
        + (c.energy ? tile('mdi:lightning-bolt', X('energy'), j.kwh !== null ? fmtKwh(h, j.kwh) : null, 'kWh', j.kwh !== null && hrs > 0 ? `Ø ${fmtNum(h, j.kwh / hrs * 1000)} W` : '') : '')
        + tile('mdi:printer-3d-nozzle', X('filament'), j.grams !== null ? `${j.estimated ? '~' : ''}${fmtNum(h, j.grams, j.grams < 100 && !j.estimated ? 1 : 0)}` : null, 'g', len !== null && len > 0 ? `${fmtNum(h, len, 1)} m` : '')
        + (j.cost !== null ? tile('mdi:cash', X('cost'), esc(money(j.cost)), '', [costPart('mdi:lightning-bolt', X('energy'), j.energyCost), costPart('mdi:printer-3d-nozzle', X('filament'), j.filamentCost)].filter(Boolean).join(' · ')) : '');
      const headBlock = `<div class="jph">${pic ? `<img src="${esc(pic)}" alt="${esc(name)}" title="${X('enlarge')}" data-zoom="${esc(pic)}">` : ''}<div style="min-width:0"><div class="jpn">${esc(name)}</div><div class="jps"><span class="${cls}">${txt}</span> · ${esc(fmtDay(h, j.start))}</div></div></div><div class="kp">${tiles}</div>`;
      let body = `<div class="note${D.err ? ' e' : ''}">${esc(D.err ? errText(langOf(h), D.err) : X('loading'))}</div>`;
      if (D.h) {
        let wa = null; for (const x of rows[E.print_weight] || []) if (T(x) <= end + 6e4 && +x.s > 0 && x.a) wa = x.a;
        const spools = Object.entries(wa || {}).filter(([, v]) => typeof v === 'number').map(([k, g]) => [spoolOf(P, k, langOf(h)), g]).filter(([o]) => o).sort((a, b) => b[1] - a[1]).map(([o, all]) => {
          const g = all * (j.share ?? 1);
          const r = last(D.slots?.[o.id], j.start + 3e5), a = r?.a || {}, nm = r ? r.s : '';
          return `<div class="li fu"><i style="background:${paint(a.color, a.cols)}"></i><span class="x">${esc(nm || o.at)}${nm ? `<span class="at">${esc(o.at)}</span>` : ''}</span><span class="v">${j.estimated ? '~' : ''}${fmtG(h, g)} g</span></div>`; }).join('');
        const lay = nv('total_layers'), obj = nv('printable_objects'), sk = nv('skipped_objects');
        const used = [...new Set((rows[E.active_nozzle] || []).filter(x => T(x) >= j.start - 6e4 && ['left', 'right'].includes(x.s)).map(x => x.s))].sort();
        const nz = (side, label) => { const p = side ? `${side}_` : '', t = hv(`${p}nozzle_type`), d = nv(`${p}nozzle_diameter`);
          return t || d ? line('mdi:printer-3d-nozzle-outline', label, esc([t ? named(h, 'nozzle', E[`${p}nozzle_type`], t) : '', d ? `${fmtNum(h, d, 1)} mm` : ''].filter(Boolean).join(' · '))) : ''; };
        if (!used.length && NOZZLES.includes(hv('active_nozzle'))) used.push(hv('active_nozzle'));
        const noz = used.length ? used.map(s => nz(s, X(s))).join('') : nz('', X('nozzle'));
        body = `${spools ? `<div class="blk"><div class="sub">${X('filament')}</div>${spools}</div>` : ''}
          <div class="blk cols"><div><div class="sub">${X('print')}</div>${line('mdi:layers-triple-outline', X('layers'), lay !== null ? fmtNum(h, lay) : '–')}${line('mdi:shape-outline', X('objects'), obj !== null ? esc(`${fmtNum(h, obj)}${sk ? ` · ${X('skipped', {n: sk})}` : ''}`) : '–')}</div>
          <div><div class="sub">${X('settings')}</div>${line('mdi:texture-box', X('plate'), esc(named(h, 'plate', E.print_bed_type, hv('print_bed_type'))))}${line('mdi:speedometer', X('speed'), esc(named(h, 'speed', E.speed_profile, hv('speed_profile'))))}</div></div>
          ${noz ? `<div class="blk"><div class="sub">${X(used.length > 1 ? 'nozzles' : 'nozzle')}</div>${noz}</div>` : ''}${this._graph(h, c, j, end, D)}`;
      }
      return `${head}<div class="${c.dialog ? 'dlg' : ''}">${headBlock}${body}</div>`;
    }
    _load(h, P, c, j) {
      const key = `${P.id}|${j.start}|${c.power}`; let D = DETAIL.get(key);
      if (!D) DETAIL.set(key, D = {t: 0, busy: false, err: null});
      if (D.busy || !h.callWS || (D.t && D.end === j.end && !((j.running || D.err) && Date.now() - D.t > 55e3))) return D;
      Object.assign(D, {busy: true, end: j.end});
      const E = P.e, end = (j.end ?? Date.now()) + 6e4, from = j.start - 6e4;
      const keys = ['print_weight', 'print_length', 'total_layers', 'printable_objects', 'skipped_objects', 'print_bed_type', 'speed_profile', 'active_nozzle', 'nozzle_type', 'nozzle_diameter', 'left_nozzle_type', 'left_nozzle_diameter', 'right_nozzle_type', 'right_nozzle_diameter'];
      Promise.all([history(h, keys.map(k => E[k]).filter(Boolean), from, end, true), c.power ? history(h, [c.power], from, end, false) : {}])
        .then(async ([a, p]) => {
          const ids = [...new Set((a[E.print_weight] || []).flatMap(x => Object.keys(x.a || {})).map(k => spoolOf(P, k, 'en')?.id).filter(Boolean))];
          const slots = await history(h, ids, from, j.start + 3e5, true);
          Object.assign(D, {h: a, slots, power: p[c.power] || [], err: null}); })
        .catch(e => { D.err = e; }).finally(() => { D.busy = false; D.t = Date.now(); redrawDetails(); });
      return D;
    }
    // the plug's power over the job: averages of equal time slots
    _graph(h, c, j, end, D) {
      if (!c.power) return '';
      const N = 160, step = (end - j.start) / N, f = {kW: 1000, mW: .001}[h.states[c.power]?.attributes?.unit_of_measurement] ?? 1, r = (D.power || []).filter(x => toNum(x.s) !== null), ys = [];
      if (!r.length || !(step > 0)) return '';
      for (let i = 0; i < N; i++) { const a = j.start + i * step, b = a + step, inside = []; const k0 = idx(r, a);
        if (k0 >= 0) inside.push(+r[k0].s); for (let k = k0 + 1; k < r.length && T(r[k]) < b; k++) inside.push(+r[k].s);
        ys.push(inside.length ? inside.reduce((x, y) => x + y, 0) / inside.length * f : null); }
      const top = Math.max(1, ...ys.map(y => y ?? 0)), pts = ys.map((y, i) => (y === null ? null : `${((i + .5) / N * 300).toFixed(1)},${(54 - y / top * 50).toFixed(1)}`)).filter(Boolean);
      if (pts.length < 2) return '';
      const x0 = pts[0].split(',')[0], x1 = pts[pts.length - 1].split(',')[0];
      this._plot = {ys, from: j.start, step, max: `max. ${fmtNum(h, top)} W`};
      return `<div class="blk"><div class="sub">${this._t('power')}<span class="sr">${this._plot.max}</span></div><div class="gr" data-e="${esc(c.power)}"><svg viewBox="0 0 300 56" preserveAspectRatio="none">
        <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--_w)" stop-opacity=".35"></stop><stop offset="1" stop-color="var(--_w)" stop-opacity="0"></stop></linearGradient></defs>
        <polygon points="${x0},56 ${pts.join(' ')} ${x1},56" fill="url(#g)"></polygon><polyline points="${pts.join(' ')}" fill="none" stroke="var(--_w)" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"></polyline></svg></div>
        <div class="gx"><span>${fmtTime(h, j.start)}</span><span>${fmtTime(h, (j.start + end) / 2)}</span><span>${j.running ? this._t('now') : fmtTime(h, end)}</span></div></div>`;
    }
  }

  // ==== AMS ===================================================================================================
  const NOZZLES = ['left', 'right'];
  class AmsOverviewCard extends BaseCard {
    static getConfigElement() { return editors.ams(); }
    static TITLE = 'ams';
    static CSS = `
.gs { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:16px; } .gs.n1 { grid-template-columns:minmax(0,1fr); } @container (max-width:620px) { .gs { grid-template-columns:minmax(0,1fr); } }
.tower { display:flex; flex-direction:column; gap:8px; }
.tower.fr { padding:8px; border-radius:16px; border:1px solid ${LINE}; background:${layer(95)}; } .tower.fr.act { border-color:var(--_a); }
.tf { display:flex; align-items:center; gap:6px; padding:0 4px; font-size:12px; color:var(--secondary-text-color); white-space:nowrap; } .tf ha-icon { --mdc-icon-size:16px; } .tf b { flex:1; font-weight:500; color:var(--primary-text-color); }
.to { color:var(--_at) !important; background:var(--_a); font-weight:500; padding:1px 8px; border-radius:999px; }
.hts, .as { display:grid; gap:8px; } .as { grid-template-columns:minmax(0,1fr); } .tower:not(.fr) .as { grid-template-columns:repeat(auto-fit, minmax(min(280px, 100%), 1fr)); }
.am { background:${layer(91)}; border-radius:12px; padding:10px 12px; min-width:0; } .am.act { box-shadow:inset 0 0 0 1px var(--_a); }
.am .h { display:flex; align-items:center; gap:8px; font-size:13px; margin-bottom:8px; } .am .h b { flex:1; min-width:0; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.am .mt { display:inline-flex; align-items:center; gap:4px; font-size:11px; color:var(--secondary-text-color); white-space:nowrap; } .am .mt span { display:inline-flex; align-items:center; } .am .mt ha-icon { --mdc-icon-size:14px; display:inline-flex; }
.am.ht { padding:10px 8px 8px; text-align:center; } .am .to { font-size:11px; white-space:nowrap; } .am.ht .h { flex-wrap:wrap; gap:2px 6px; justify-content:center; margin-bottom:6px; } .am.ht .h b { flex:0 1 auto; } .am.ht .mt { display:flex; flex-wrap:wrap; justify-content:center; margin-top:6px; min-height:14px; }
.am.ext { margin-top:16px; background:${layer(95)}; border:1px solid ${LINE}; }
.sl { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; } .sl.one { grid-template-columns:minmax(0,1fr); } .ext .sl { grid-template-columns:repeat(2, minmax(0,1fr)); }
.sp { display:flex; flex-direction:column; align-items:center; gap:3px; cursor:pointer; min-width:0; padding:4px 2px; border-radius:10px; position:relative; }
.sl:not(.one) .sp { background:${layer(84)}; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color, #fff) 8%, transparent); }
.sp.act { background:linear-gradient(var(--_ab), var(--_ab)), ${layer(91)}; } .sl:not(.one) .sp.act { background:linear-gradient(var(--_ab), var(--_ab)), ${layer(84)}; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--_a) 50%, transparent); }
@media (hover:hover) { .sp:hover { filter:brightness(1.15); } }
.sp .no { position:absolute; top:5px; left:5px; width:18px; height:18px; border-radius:50%; display:grid; place-items:center; font-size:11px; line-height:1; font-weight:700; color:var(--primary-text-color); background:color-mix(in srgb, var(--primary-text-color, #fff) 12%, transparent); }
.sp.act .no { color:var(--_at); background:var(--_a); }
.rg { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; flex:none; } .sp.act .rg { box-shadow:0 0 0 2px var(--_a); } .sp.warn .rg { box-shadow:0 0 0 2px var(--_w); }
.sp i { position:relative; width:30px; height:30px; border-radius:50%; border:2px solid color-mix(in srgb, var(--primary-text-color, #fff) 15%, transparent); box-sizing:border-box; } .rg.on i { width:26px; height:26px; border:none; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color, #fff) 18%, transparent); }
.sp.na { opacity:.45; } .sp.na i { border-style:dashed; } .sp.empty i { background:repeating-linear-gradient(45deg, color-mix(in srgb, var(--primary-text-color, #fff) 8%, transparent) 0 3px, transparent 3px 6px) !important; }
.wn { position:absolute; top:-8px; right:-9px; --mdc-icon-size:16px; display:inline-flex; color:var(--_w); filter:drop-shadow(0 0 2px rgba(0,0,0,.9)); }
.tx { display:flex; flex-direction:column; align-items:center; min-width:0; max-width:100%; line-height:14px; }
.tx span { font-size:11px; color:var(--primary-text-color); max-width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .tx .v, .tx .v span, .tx .g, .sp.empty .tx span { color:var(--secondary-text-color); } .tx .g { font-variant-numeric:tabular-nums; } .tx .g.lo { color:var(--_w); }
.tx .rv { display:inline-flex; align-items:center; gap:2px; } .rf { --mdc-icon-size:12px; display:inline-flex; flex:none; opacity:.8; position:relative; top:-1px; }
.sl.one .sp { flex-direction:row; gap:8px; } .sl.one .tx { align-items:flex-start; } .sl.one .tx span { font-size:12px; } .sl.one .sp.empty .tx span + span, .sl.one .sp.na .tx span + span { display:none; }
`;
    _normalize(c) {
      const {n, entity, base} = common(AMS, c, 'mdi:tray-full');
      if (c.groups != null && (!Array.isArray(c.groups) || c.groups.some(g => !isMap(g) || !Array.isArray(g.units)))) fail(AMS, 'cfgGroups');
      return {...base, groups: (c.groups || []).map(g => ({name: str(g.name), units: g.units.map(u => String(u).trim().toUpperCase().replace(/^AMS\s*/, ''))})),
        external: c.external !== false, low: n('low', 20, 0, 100), inventory: entity('inventory'), stock: str(c.stock_path)};
    }
    _watch(P, h) { return P ? [P.e.hms_errors, P.e.active_nozzle, P.e.filament_change_status, ...P.track, ...P.external, this._cfg.inventory || P.stock, ...P.units.flatMap(u => [...u.slots, u.e.humidity, u.e.ams_temp, u.e.remaining_drying_time, u.e.connected_nozzle])] : []; }
    _html(h, P, c) {
      const X = this._t, S = id => h.states[id], n = id => toNum(val(S(id))), W = spoolWarnings(P, S(P.e.hms_errors));
      const live = u => u.slots.some(id => S(id)?.attributes?.active);
      // which nozzle an AMS feeds: wired to one, or through the track switch, whose inputs name the AMS they come from
      const act = NOZZLES.includes(S(P.e.active_nozzle)?.state) ? S(P.e.active_nozzle).state : null;
      const viaSwitch = u => P.track.map(S).find(s => NOZZLES.includes(s?.state) && s.attributes.ams_index != null && s.attributes.ams_index === u.index)?.state;
      const nozzleOf = u => { const w = S(u.e.connected_nozzle)?.state; return viaSwitch(u) || (live(u) ? (NOZZLES.includes(w) ? w : act) : null); };
      const tag = z => `<span class="to">→ ${X(z === 'left' ? 'toLeft' : 'toRight')}</span>`;
      // what is left: the AMS's live percentage for spools with an RFID tag, in grams through the cloud inventory; without a
      // live one the inventory's last figure. Other spools report 0 %, which means "not known"
      const INV = {}; for (const x of S(c.inventory || P.stock)?.attributes?.spools || []) if (x.rfid) INV[x.rfid] = x;
      const tagged = a => typeof a.tag_uid === 'string' && /[1-9a-f]/i.test(a.tag_uid);
      const left = a => { const iv = INV[a.tray_uuid], r = toNum(a.remain), g0 = toNum(a.remaining_weight_g);
        const p = r !== null && (r > 0 || (r === 0 && tagged(a))) ? r : toNum(iv?.remaining_pct);
        const g = g0 !== null && (g0 > 0 || (g0 === 0 && tagged(a))) ? g0 : p !== null && toNum(iv?.total_g) > 0 ? p / 100 * iv.total_g : toNum(iv?.remaining_g);
        return p === null && g === null ? null : {p, txt: g !== null ? `${fmtNum(h, g)} g` : `${fmtNum(h, p)} %`, lo: p !== null && p < c.low}; };
      const spool = (id, u, i) => {
        const s = S(id), a = s?.attributes || {}, name = val(s) || '', na = !s || ['unavailable', 'unknown'].includes(s.state), empty = !na && (a.empty === true || (!name && !hex(a.color)));   // printer off: not known, which is not "empty"
        const L = empty || na ? null : left(a), w = u && W.find(x => x.unit === u && x.slot === i + 1);
        // two rows: the product ("PLA Matte") and the maker ("Bambu"), split around the material type in the spool's name
        const ty = a.type && a.type !== '?' ? a.type : name, k = ty ? name.indexOf(ty) : -1, mk = k >= 0 ? name.slice(0, k).trim() : '', vr = k >= 0 ? name.slice(k + ty.length).trim() : '';
        const tip = w ? w.text : [name, a.color_name, L ? X('leftOver', {t: `${L.txt}${L.p !== null && L.txt.endsWith('g') ? ` (${fmtNum(h, L.p)} %)` : ''}`}) : ''].filter(Boolean).join(' · ');
        const top = empty ? X('empty') : na ? '–' : esc(vr ? `${ty} ${vr}` : ty) + (!u && L ? ` · ${L.txt}` : '');
        const maker = !u && a.active && act ? tag(act) : !empty && !na && tagged(a) ? `<span class="v rv"><ha-icon class="rf" icon="mdi:nfc-variant" title="${X('rfid')}"></ha-icon><span>${esc(mk || 'Bambu')}</span></span>` : `<span class="v">${!empty && mk ? esc(mk) : '&nbsp;'}</span>`;
        return `<div class="sp ${empty ? 'empty' : ''} ${na ? 'na' : ''} ${a.active ? 'act' : ''} ${w ? 'warn' : ''}" data-e="${esc(w ? P.e.hms_errors : id)}" title="${esc(tip)}">${u && u.slots.length > 1 ? `<b class="no">${i + 1}</b>` : ''}
          <div class="rg ${L && L.p !== null ? 'on' : ''}" style="${L && L.p !== null ? `background:conic-gradient(${L.lo ? 'var(--_w)' : 'var(--primary-color)'} ${Math.min(100, L.p)}%, color-mix(in srgb, var(--primary-text-color, #fff) 10%, transparent) 0)` : ''}"><i style="background:${empty || na ? 'transparent' : paint(a.color, a.cols)}">${w ? '<ha-icon class="wn" icon="mdi:alert"></ha-icon>' : ''}</i></div>
          <div class="tx"><span>${top}</span>${maker}${u ? `<span class="g ${L?.lo ? 'lo' : ''}">${L ? L.txt : '&nbsp;'}</span>` : ''}</div></div>`; };
      const climate = u => { const hu = n(u.e.humidity), t = n(u.e.ams_temp), dry = n(u.e.remaining_drying_time), hours = S(u.e.remaining_drying_time)?.attributes?.unit_of_measurement === 'h';
        const x = [hu !== null ? `<span><ha-icon icon="mdi:water-percent"></ha-icon>${fmtNum(h, hu)} %</span>` : '', t !== null ? `<span>${fmtNum(h, t)} ${esc(S(u.e.ams_temp).attributes.unit_of_measurement || '°C')}</span>` : '',
          dry ? `<span title="${X('drying')}"><ha-icon icon="mdi:heat-wave"></ha-icon>${fmtDur(Math.round(dry * (hours ? 60 : 1))).join(' ')}</span>` : ''].filter(Boolean).join('<span>·</span>');
        return `<span class="mt">${x}</span>`; };
      const box = (u, own) => { const z = own && nozzleOf(u), to = z ? tag(z) : '', m = climate(u), sp = u.slots.map((id, i) => spool(id, u, i)).join('');
        return u.slots.length === 1 ? `<div class="am ht ${live(u) ? 'act' : ''}"><div class="h"><b>${esc(u.label)}</b>${to}</div><div>${sp}</div>${m}</div>` : `<div class="am ${live(u) ? 'act' : ''}"><div class="h"><b>${esc(u.label)}</b>${to}${m}</div><div class="sl">${sp}</div></div>`; };
      const off = P.units.length > 0 && P.units.every(u => u.slots.every(id => !S(id) || ['unavailable', 'unknown'].includes(S(id).state)));
      // units under "groups" by number ("1", "HT 2") or model ("3H"); what no group names comes after them
      const find = k => P.units.find(u => (u.no !== null ? `${u.ht ? 'HT ' : ''}${u.no}` : u.model.toUpperCase().replace(/^AMS\s*/, '')) === k.replace(/^HT\s*/, 'HT '));
      const groups = c.groups.map(g => ({name: g.name, units: g.units.map(find).filter(Boolean)})), rest = P.units.filter(u => !groups.some(g => g.units.includes(u)));
      if (rest.length) groups.push({name: null, units: rest});
      const boxes = groups.filter(g => g.units.length).map(g => { const one = g.units.filter(u => u.slots.length === 1), many = g.units.filter(u => u.slots.length > 1), to = [...new Set(g.units.map(nozzleOf).filter(Boolean))].sort();
        return `<div class="tower ${g.name ? 'fr' : ''} ${to.length ? 'act' : ''}">${g.name ? `<div class="tf"><ha-icon icon="mdi:source-branch"></ha-icon><b>${esc(g.name)}</b>${to.length ? to.map(tag).join('') : off ? '' : `<span>${X('free')}</span>`}</div>` : ''}
          ${one.length ? `<div class="hts" style="grid-template-columns:repeat(${Math.min(3, one.length)}, minmax(0,1fr))">${one.map(u => box(u, !g.name)).join('')}</div>` : ''}${many.length ? `<div class="as">${many.map(u => box(u, !g.name)).join('')}</div>` : ''}</div>`; });
      const step = S(P.e.filament_change_status)?.state, items = [];
      if (off) items.push({text: X('offline')});
      if (step && !NO_CHANGE.includes(step)) items.push({text: named(h, 'change', P.e.filament_change_status, step), icon: 'mdi:swap-horizontal', color: 'var(--bambu-cards-accent, var(--info-color, #039be5))', tap_action: {action: 'more-info', entity: P.e.filament_change_status}});
      if (W.length) items.push({text: W.length > 1 ? X('nSpools', {n: W.length}) : `${W[0].unit.label}${W[0].unit.slots.length > 1 ? ` ${X('slot', {n: W[0].slot})}` : ''}`, icon: 'mdi:alert', color: 'var(--warning-color, #ffb74d)', title: W.map(x => x.text).join('\n'), tap_action: {action: 'more-info', entity: P.e.hms_errors}});
      if (c.stock) { const low = Object.values(INV).filter(x => x.remaining_g > 0 && (x.remaining_pct ?? 100) < c.low).length;
        items.push({text: dots([X('stock'), ...(low ? [{text: X('nLow', {n: low}), color: 'var(--warning-color, #ffb74d)'}] : [])]), icon: 'mdi:warehouse', tap_action: {action: 'navigate', navigation_path: c.stock}}); }
      return `${this._header(items)}<div class="gs ${boxes.length > 1 ? '' : 'n1'}">${boxes.join('')}</div>
        ${c.external && P.external.length ? `<div class="am ext"><div class="h"><b>${X(P.external.length > 1 ? 'externals' : 'external')}</b></div><div class="sl one">${P.external.map(id => spool(id)).join('')}</div></div>` : ''}`;
    }
    getCardSize() { return 10; }
  }

  // ==== nozzles and hotend rack ===============================================================================
  class HotendsCard extends BaseCard {
    static getConfigElement() { return editors.hotends(); }
    static TITLE = 'nozzles';
    static CSS = `
.rk { display:flex; flex-direction:column; gap:2px; margin:4px 0 8px; } .rk:last-child { margin-bottom:0; }
.hr { display:grid; grid-template-columns:14px 22px minmax(0,1fr) auto; align-items:center; column-gap:10px; padding:5px 8px; border-radius:10px; }
@media (hover:hover) { .hr[data-e]:hover { background:color-mix(in srgb, var(--primary-text-color, #fff) 5%, transparent); } .hr.act[data-e]:hover { background:var(--_ab); filter:brightness(1.15); } }
.hr .no { font-size:12px; color:var(--secondary-text-color); text-align:center; } .hr i { width:22px; height:22px; border-radius:50%; border:2px solid color-mix(in srgb, var(--primary-text-color, #fff) 15%, transparent); box-sizing:border-box; }
.hr .n { min-width:0; font-size:13px; line-height:16px; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .hr .n.one { display:flex; align-items:center; min-height:30px; }
.hr .n small { display:block; font-size:11px; line-height:14px; color:var(--secondary-text-color); overflow:hidden; text-overflow:ellipsis; }
.hr .r { display:flex; flex-direction:column; align-items:flex-end; gap:2px; min-width:40px; } .hr .tag { font-size:11px; line-height:15px; padding:0 7px; border-radius:999px; background:color-mix(in srgb, var(--primary-text-color, #fff) 6%, transparent); color:var(--secondary-text-color); white-space:nowrap; }
.hr .h { font-size:12px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
.hr.act { background:var(--_ab); } .hr.act .tag { background:var(--_a); color:var(--_at); font-weight:500; } .hr.act .no, .hr.act .h { color:var(--primary-text-color); }
.hr.empty { opacity:.6; } .hr.na { opacity:.45; } .hr.empty i, .hr.na i { border-style:dashed; }
`;
    _normalize(c) { return common(HOT, c, 'mdi:printer-3d-nozzle').base; }
    _watch(P) { return P ? [...P.rack.flatMap(r => [r.id, r.hours]), ...['active_nozzle', 'active_tray', 'nozzle_type', 'nozzle_diameter', 'nozzle_temp'].map(k => P.e[k]),
      ...NOZZLES.flatMap(s => [`${s}_nozzle_type`, `${s}_nozzle_diameter`, `${s}_nozzle_temp`, `${s}_extruder_tray`, `${s}_extruder_filament_state`].map(k => P.e[k]))] : []; }
    _html(h, P, c) {
      const X = this._t, S = k => h.states[P.e[k]], act = S('active_nozzle')?.state, two = !!P.e.left_nozzle_type;
      const row = (cls, no, col, main, sub, tag, right, id) => `<div class="hr ${cls}"${id ? ` data-e="${esc(id)}"` : ''}><span class="no">${no}</span><i style="background:${col}"></i>${sub ? `<div class="n">${esc(main)}<small>${esc(sub)}</small></div>` : `<div class="n one">${esc(main)}</div>`}
        <div class="r">${tag ? `<span class="tag">${tag}</span>` : ''}<span class="h">${right}</span></div></div>`;
      const mm = d => (toNum(d) !== null ? `${fmtNum(h, +d, 1)} mm` : ''), join = (...x) => x.filter(Boolean).join(' · ');
      const R = P.rack.map(r => ({...r, s: h.states[r.id], a: h.states[r.id]?.attributes || {}})), unk = r => !val(r.s), known = R.some(r => !unk(r)), mounted = R.find(r => r.s?.state === 'mounted');
      // the spool loaded into a nozzle (state = its name, "none" without one)
      const tray = k => { const s = S(k); return val(s) && s.state !== 'none' ? {id: P.e[k], a: s.attributes || {}, name: s.attributes?.name && !['Empty', '?'].includes(s.attributes.name) ? s.attributes.name : ''} : null; };
      const head = (side, label) => { const p = side ? `${side}_` : '', t = tray(side ? `${side}_extruder_tray` : 'active_tray'), m = side === 'right' ? mounted : null, on = side ? act === side : false, fil = S(`${p}extruder_filament_state`)?.state, temp = toNum(val(S(`${p}nozzle_temp`)));
        const loaded = t?.name || (fil === 'on' ? X('loaded') : fil === 'off' && !(side === 'right' && R.length) ? X('noFilament') : '');
        return row(on ? 'act' : '', label, t ? paint(t.a.color, t.a.cols) : m ? paint(m.a.color) : 'transparent', named(h, 'nozzle', P.e[`${p}nozzle_type`], S(`${p}nozzle_type`)?.state),
          join(mm(val(S(`${p}nozzle_diameter`))), side === 'right' && R.length ? (m ? X('hotend', {n: m.no}) : known ? X('noHotend') : '') : '', loaded), on ? X('active') : '',
          temp !== null ? `${fmtNum(h, temp)} ${esc(S(`${p}nozzle_temp`).attributes.unit_of_measurement || '°C')}` : '', m ? m.id : t ? t.id : P.e[`${p}nozzle_type`]); };
      const heads = two ? head('left', X('left')[0]) + head('right', X('right')[0]) : head('', '');
      const rack = R.map(r => { if (unk(r)) return row('na', r.no, 'transparent', '–', '', '', '–', r.id);
        const empty = r.s.state === 'empty', on = r.s.state === 'mounted', hrs = toNum(val(h.states[r.hours]));
        return row(`${on ? 'act' : ''} ${empty ? 'empty' : ''}`, r.no, empty ? 'transparent' : paint(r.a.color), empty ? X('noHotend') : named(h, 'nozzle', P.e.right_nozzle_type, r.a.nozzle_type),
          empty ? '' : join(mm(r.a.nozzle_diameter), r.a.filament_name && r.a.filament_name !== 'Empty' ? r.a.filament_name : X('unused')), on ? X('inHead') : empty ? X('empty') : '',
          empty ? '' : hrs === 0 ? X('isNew') : hrs !== null ? `${fmtNum(h, hrs, hrs < 10 ? 1 : 0)} h` : '–', r.id); }).join('');
      return `${this._header([])}${rack ? `<div class="sub">${X('toolheads')}</div>` : ''}<div class="rk">${heads}</div>${rack ? `<div class="sub">${X('rack')}</div><div class="rk">${rack}</div>` : ''}`;
    }
  }

  // ==== filament stock ========================================================================================
  class FilamentStockCard extends BaseCard {
    static getConfigElement() { return editors.stock(); }
    static TITLE = 'stock';
    static CSS = `
.ig + .ig, .fp { margin-top:14px; } .sub .sr[data-e]:hover { filter:brightness(1.4); }
.inv { display:grid; grid-template-columns:repeat(auto-fill, minmax(96px, 1fr)); gap:6px; margin-top:4px; }
.iv { box-sizing:border-box; display:flex; flex-direction:column; align-items:center; gap:3px; padding:8px 4px 6px; border-radius:12px; background:${layer(95)}; min-width:0; } .iv.ams { background:linear-gradient(var(--_ab), var(--_ab)), ${layer(95)}; }
.iv .rg { width:36px; height:36px; border-radius:50%; display:grid; place-items:center; } .iv i { width:26px; height:26px; border-radius:50%; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color, #fff) 18%, transparent); }
.iv span { max-width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:12px; line-height:15px; color:var(--primary-text-color); } .iv span.v, .iv span.at { font-size:11px; line-height:14px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
.iv.low span.v { color:var(--_w); } .iv.ams span.at { color:var(--_a); }
`;
    _normalize(c) { const {n, entity, price, prices, base} = common(STOCK, c, 'mdi:warehouse'); return {...base, free: true, inventory: entity('inventory'), low: n('low', 20, 0, 100), prices: prices(), standard: price('default_price')}; }
    _inv(h) { return this._cfg.inventory || scan(h).stock; }
    _units(h) { return scan(h).printers.flatMap(id => printer(h, id).units); }
    _watch(_, h) { return [this._inv(h), ...this._units(h).flatMap(u => u.slots), ...Object.values(this._cfg.prices), this._cfg.standard].filter(isId); }
    _html(h, _, c) {
      const X = this._t, id = this._inv(h), s = h.states[id];
      if (!s) return `${this._header([])}<div class="note">${X('noInventory')}</div>`;
      const where = {};      // the spool's RFID -> the AMS slot it is in
      for (const u of this._units(h)) u.slots.forEach((e, i) => { const a = h.states[e]?.attributes || {}; if (/[1-9A-F]/i.test(a.tray_uuid || '')) where[a.tray_uuid.toUpperCase()] = {at: u.slots.length > 1 ? `${u.label} · ${i + 1}` : u.label, color: a.color_name}; });
      const all = s.attributes.spools || [], live = all.filter(x => x.remaining_g > 0), kg = l => fmtNum(h, l.reduce((a, x) => a + x.remaining_g, 0) / 1000, 1);
      const low = live.filter(x => (x.remaining_pct ?? 100) < c.low).length, none = all.length - live.length, groups = {};
      for (const x of live) (groups[(x.type || '?').split('-')[0]] ||= []).push(x);      // by family: ABS-GF goes with ABS
      const order = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length || a.localeCompare(b));
      const tile = x => { const w = where[String(x.rfid || '').toUpperCase()], p = Math.max(0, Math.min(100, x.remaining_pct ?? 0)), lo = p < c.low, name = String(x.name || '');
        const tip = [`${x.vendor || ''} ${name}`.trim(), w?.color, X('of', {a: `${fmtNum(h, x.remaining_g)} g`, b: `${fmtNum(h, x.total_g || 0)} g`}), w ? X('inUnit', {u: w.at}) : X('store'), x.note].filter(Boolean).join(' · ');
        return `<div class="iv ${w ? 'ams' : ''} ${lo ? 'low' : ''}" title="${esc(tip)}"><div class="rg" style="background:conic-gradient(${lo ? 'var(--_w)' : 'var(--primary-color)'} ${p}%, color-mix(in srgb, var(--primary-text-color, #fff) 10%, transparent) 0)"><i style="background:${paint(x.color, x.colors)}"></i></div>
          <span>${esc(name.replace(x.type, '').trim() || x.type || '?')}</span><span class="v">${fmtNum(h, x.remaining_g)} g</span><span class="at">${esc(w ? w.at : X('store'))}</span></div>`; };
      const PR = Object.entries(c.prices), half = Math.ceil(PR.length / 2), money = p => { const v = priceVal(h, p); return v === null ? '–' : `${esc(fmtMoney(h, v))}/kg`; }, link = p => (isId(p) ? p : null);
      const pl = ([n, p]) => line('mdi:cash', n, money(p), link(p));
      const prices = PR.length || c.standard !== null ? `<div class="fp"><div class="sub">${X('prices')}${c.standard !== null ? `<span class="sr"${link(c.standard) ? ` data-e="${c.standard}"` : ''}>${X('others')} ${money(c.standard)}</span>` : ''}</div>
        <div class="cols tight"><div>${PR.slice(0, half).map(pl).join('')}</div><div>${PR.slice(half).map(pl).join('')}</div></div></div>` : '';
      const text = dots([X('nSpools', {n: live.length}), `${kg(live)} kg`, ...(low ? [{text: X('nLow', {n: low}), color: 'var(--warning-color, #ffb74d)'}] : []), ...(none ? [X('nEmpty', {n: none})] : [])]);
      return `${this._header([{text, tap_action: {action: 'more-info', entity: id}}])}${order.map(t => `<div class="ig"><div class="sub">${esc(t)}<span class="sr">${kg(groups[t])} kg</span></div>
        <div class="inv">${groups[t].sort((a, b) => String(a.name).localeCompare(String(b.name)) || b.remaining_g - a.remaining_g).map(tile).join('')}</div></div>`).join('') || `<div class="note">${X('noStock')}</div>`}${prices}`;
    }
  }

  window.customCards = window.customCards || [];
  for (const [tag, cls, name, description] of [
    [JOBS, PrintJobsCard, 'Bambu Print Jobs', 'The last print jobs with duration, filament, energy and cost.'],
    [JOB, PrintJobCard, 'Bambu Print Job Details', 'One print job in detail: spools, nozzles, settings, energy and cost.'],
    [AMS, AmsOverviewCard, 'Bambu AMS Overview', 'All AMS units with their spools, climate, warnings and the way to the nozzle.'],
    [HOT, HotendsCard, 'Bambu Nozzles and Hotend Rack', 'Nozzles with filament and temperature, and the hotend rack of the H2C.'],
    [STOCK, FilamentStockCard, 'Bambu Filament Stock', 'The Bambu Cloud filament inventory by material, with prices.']]) {
    if (!customElements.get(tag)) customElements.define(tag, cls);
    if (!window.customCards.some(c => c.type === tag)) window.customCards.push({type: tag, name, description, preview: true, documentationURL: REPO});
  }
  // for other cards on the page: the jobs of a print jobs card, the electricity price it uses, and which job the detail
  // cards show (see README); the rest is for the tests
  window.BambuPrintCards = {VERSION, TEXT, NAMES, printer, spoolOf, spoolWarnings, filamentPrice, hex, STORE,
    jobs(hass, device) { const P = printer(hass, device); if (!P) return null; const S = [...STORE.entries()].find(([k]) => k.startsWith(`${P.id}|`))?.[1]; return S ? jobList(hass, P, S) : null; },
    select(hass, start, device) { const P = printer(hass, device); if (P) { SELECTED.set(P.id, start); redrawDetails(); } },
    energyPrice(hass, device) { const P = printer(hass, device), S = P && [...STORE.entries()].find(([k]) => k.startsWith(`${P.id}|`))?.[1]; return S ? priceVal(hass, S.cfg.energyPrice ?? S.grid ?? null) : null; }};
  console.info(`%c BAMBU-PRINT-CARDS %c ${VERSION} `, 'background:#66bb6a;color:#000;font-weight:700', 'background:#333;color:#fff');
})();
