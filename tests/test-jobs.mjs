// the job list and one job in detail
import {NOW, at, card, $, $$, text, sleep, fire, ok, eq, throws, moreInfo, done, X} from './setup.mjs';
import {demo, DEV, JOBS_CONFIG} from './demo.mjs';
const TAG = 'bambu-print-jobs-card', D = demo(NOW), c = card(TAG, JOBS_CONFIG, D.hass);
ok(/loading/.test(text($(c, 'ha-card'))), 'says that it loads');
await sleep();
const L = X.jobs(D.hass, DEV), near = (a, b, e = .01) => Math.abs(a - b) < e;
eq(L.map(j => [j.name, j.minutes, j.running, j.ok]), [['Cable clip set', 80, true, false], ['Drawer organizer v3', 214, false, true], ['Phone stand', 47, false, true], ['Phone stand', 26, false, false], ['Planter large', 512, false, true], ['Raspberry Pi case', 96, false, true]], 'jobs from the status history, newest first');
ok(near(L[1].kwh, .428, .003) && near(L[4].kwh, 1.126, .003), 'energy: the meter at the end minus at the start', L.map(j => j.kwh));
eq([L[0].grams, L[0].estimated, L[3].grams, L[3].estimated, L[1].grams, L[1].estimated], [60, true, 15.7, true, 186.2, false], 'filament: running and aborted jobs count by progress, marked as estimate');
ok(near(L[0].filamentCost, (100 * 18 + 20 * 20) / 1000 / 2), 'filament cost: each spool with its own price, others with the default price', L[0].filamentCost);
ok(near(L[1].filamentCost, 186.2 * 25 / 1000), 'a price for "PETG" also covers "Bambu PETG HF"', L[1].filamentCost);
ok(near(L[1].energyCost, L[1].kwh * .3, 1e-6) && near(X.energyPrice(D.hass, DEV), .3), 'electricity price from the Energy dashboard');
const rows = $$(c, '.jb[data-job]');
eq(rows.length, 6, 'one row per job'); ok(/^Cable clip set.*1:20 h ?~60 g 0\.24 kWh ?€1\.17$/.test(text(rows[0])), 'row of the running job', text(rows[0]));
ok(/file_cache\/00M\/prints\/drawer%201\.png\?signed$/.test($(rows[1].getRootNode().host, `[data-job="${L[1].start}"] img`)?.getAttribute('src')), 'plate picture through a signed address');
ok(/image_proxy.*&v=/.test(rows[0].querySelector('img')?.getAttribute('src') || ''), 'the newest job falls back to the printer\'s picture');
ok(!rows[4].querySelector('img') && rows[4].querySelector('ha-icon'), 'no picture: a status icon');
ok(/^[\d.]+ kg · [\d.]+ kWh · €/.test(text($(c, '.hdr .m'))), 'totals in the header', text($(c, '.hdr .m')));

// a job that ends: fetched again, no longer running
{ at(NOW + 5e3); const n = D.calls.length; D.H[D.ids.print_status].push({s: 'finish', lu: NOW / 1000}); D.H[D.ids.print_progress].push({s: '100', lu: NOW / 1000 - 2}); at(NOW + 6e4);
  const h = {...D.hass, states: {...D.S, [D.ids.print_status]: {...D.S[D.ids.print_status], state: 'finish', last_changed: new Date(NOW).toISOString()}}}; c.hass = h; await sleep();
  const j = X.jobs(h, DEV)[0]; ok(D.calls.length > n && !j.running && j.ok && j.grams === 120 && !j.estimated, 'a finished job is complete without a reload', j); at(NOW); }

// details
{ let shown = null; window.addEventListener('bambu-print-job', e => { shown = e.detail; });
  const E = demo(NOW), b = card(TAG, {...JOBS_CONFIG, days: 11}, E.hass); await sleep(); fire($$(b, '.jb[data-job]')[1]); await sleep();
  const d = $(b, 'dialog bambu-print-job-card'), t = text($(d, 'ha-card'));
  ok(!!d && /Drawer organizer v3 ?Completed/.test(t), 'a click opens the job in a dialog', t);
  ok(/Bambu PETG HFAMS 2 Pro \(2\) · 1 ?186 g/.test(t), 'spool with name, place and grams', t); ok(/Layers180 ObjectsObjects|Layers180/.test(t) && /4 · 1 skipped/.test(t) && /Textured PEI/.test(t), 'print and settings');
  eq([shown.start, shown.end], [X.jobs(E.hass, DEV)[1].start, X.jobs(E.hass, DEV)[1].end], 'tells other cards which job is on show'); ok(!!$(d, '.gr polyline'), 'power graph');
  $(b, 'dialog button').click(); ok(!$(b, 'dialog'), 'closes again');
  const n = card(TAG, {...JOBS_CONFIG, days: 11, details: '#job'}, E.hass); await sleep(); fire($$(n, '.jb[data-job]')[2]); eq([location2(), !!$(n, 'dialog')], ['#job', false], 'details: "#job" opens a pop-up by its hash instead'); }
{ const F = demo(NOW), d = card('bambu-print-job-card', {...JOBS_CONFIG, days: 4, header: false}, F.hass); await sleep(); const a = X.jobs(F.hass, DEV)[2]; X.select(F.hass, a.start, DEV); await sleep();
  ok(!$(d, '.hdr') && text($(d, '.jpn')) === a.name && $(d, '.jps .bad, .jps .ok').className === (a.ok ? 'ok' : 'bad'), 'select() picks the job from outside; header: false', text($(d, 'ha-card'))); }
function location2() { return window.location.hash; }

// reduced set-ups
{ const E = demo(NOW, {running: false}), b = card(TAG, {days: 9}, E.hass); await sleep(); ok(!!$(b, '.jbw.nk') && !/kWh/.test(text($(b, '.hdr'))), 'without energy meter and prices: no such columns');
  const F = demo(NOW); F.hass.callWS = async () => { throw {code: 'x', message: 'no recorder'}; }; const g = card(TAG, {days: 8}, F.hass); await sleep(); ok(/no recorder/.test(text($(g, '.hdr'))), 'an error is shown');
  const o = demo(NOW, {offline: true}); const p = card(TAG, {...JOBS_CONFIG, days: 7}, o.hass); await sleep(); ok($$(p, '.jb[data-job]').length === 6, 'printer off: the list stays'); }
ok(/No Bambu Lab printer/.test(text($(card(TAG, {}, {...D.hass, entities: {}}), 'ha-card'))), 'no printer: says what is missing');
ok(/energy/.test(throws(() => document.createElement(TAG).setConfig({energy: 'plug'}))) && /prices/.test(throws(() => document.createElement(TAG).setConfig({prices: {PLA: 'x'}}))) && /days/.test(throws(() => document.createElement(TAG).setConfig({days: 0}))), 'wrong settings are named');
{ const E = demo(NOW, {lang: 'de'}), b = card(TAG, {...JOBS_CONFIG, days: 6}, E.hass); await sleep(); ok(/Druckaufträge/.test(text($(b, '.hdr'))) && /0,24 kWh\s?1,17\s€/.test(text($$(b, '.jb[data-job]')[0])), 'German', text($$(b, '.jb[data-job]')[0])); }
{ const E = demo(NOW); E.S[E.ids.subtask_name].state = '<img src=x onerror=1>'; E.S[E.ids.subtask_name].last_updated = new Date(NOW - 5e3).toISOString(); const b = card(TAG, {...JOBS_CONFIG, days: 5}, E.hass); await sleep(); ok(!$(b, 'img[src="x"]') && /<img src=x/.test(text($$(b, '.jb[data-job]')[0])), 'names are escaped'); }
done('test-jobs.mjs');
