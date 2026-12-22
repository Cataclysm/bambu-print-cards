// the AMS overview
import {NOW, card, $, $$, text, fire, ok, eq, throws, moreInfo, done, X} from './setup.mjs';
import {demo, DEV, PRE} from './demo.mjs';
const TAG = 'bambu-ams-overview-card', D = demo(NOW), P = X.printer(D.hass);
eq([P.id, P.units.map(u => u.label)], [DEV, ['AMS 2 Pro (1)', 'AMS 2 Pro (2)', 'AMS HT (1)', 'AMS HT (2)']], 'units found through the devices, in order');
eq([['AMS 1 Tray 2', `${PRE}_ams_1_slot_2`], ['AMS HT 2', `${PRE}_ams_129_slot_1`], ['AMS 129 Tray 1', `${PRE}_ams_129_slot_1`], ['External Spool 2', `${PRE}_extern2`]].map(([k, id]) => X.spoolOf(P, k, 'en')?.id === id), [true, true, true, true], 'the weight\'s spool names, new and old form');
eq([X.spoolOf(P, 'unit_of_measurement', 'en'), X.spoolOf(P, 'AMS 7 Tray 1', 'en')], [null, null], 'other keys are no spools');
const c = card(TAG, {stock_path: '#stock'}, D.hass), head = text($(c, '.hdr'));
ok(/AMS 2 Pro \(2\) Slot 3/.test(head) && /Filament stock · 1 nearly empty ?›/.test(head) && !/loaded/.test(head), 'header: spool warning and stock link', head);
const sp = id => $(c, `[data-e="${PRE}_${id}"]`);
ok(sp('ams_1_slot_2').classList.contains('act') && sp('ams_1_slot_2').closest('.am').classList.contains('act'), 'the feeding spool and its AMS are marked');
ok(/PLA MatteBambu470 g/.test(text(sp('ams_1_slot_2'))), 'name, maker and grams from the inventory', text(sp('ams_1_slot_2')));
ok(!/0 [%g]/.test(text(sp('ams_1_slot_4')).replace(/^4/, '')) && !sp('ams_1_slot_4').querySelector('.rg.on'), 'a spool without RFID tag reports 0 %: not shown', text(sp('ams_1_slot_4')));
ok(!!sp('ams_2_slot_2').querySelector('.g.lo') && sp('ams_2_slot_4').classList.contains('empty'), 'nearly empty in the warning colour, empty slot');
const warned = $(c, '.sp.warn'); ok(/feed resistance/.test(warned.title) && moreInfo(c, warned) === 'binary_sensor.h2c_hms', 'the warned spool opens the printer\'s messages');
eq(text($(c, '.am.act .to')), '→ right', 'way to the nozzle from the track switch'); ok(/3:35 h/.test(text($(c, '.gs'))), 'drying time');
{ const g = card(TAG, {groups: [{name: 'Tower 1', units: ['HT 1', 1]}, {name: 'Tower 2', units: ['ams ht 2', 'AMS 2']}]}, D.hass);
  eq($$(g, '.tower').map(t => [text(t.querySelector('.tf')), t.querySelectorAll('.am').length]), [['Tower 1→ right', 2], ['Tower 2free', 2]], 'groups with their nozzle'); }
{ const N = demo(NOW, {track: false}); ok(/→ left/.test(text($(card(TAG, {}, N.hass), '.am.act .to'))), 'wired to one nozzle: that one, whatever is active'); }
{ const O = demo(NOW, {offline: true}), o = card(TAG, {}, O.hass); ok(/offline/.test(text($(o, '.hdr'))) && !$(o, '.sp.empty') && !$(o, '.to') && $$(o, '.sp.na').length === 12, 'printer off: unknown, not empty', $$(o, '.sp.na').length); }
// inside a box that takes the header (custom:dash-stack)
{ const box = document.createElement('div'); let d = null; box.addEventListener('dash-header', e => { e.preventDefault(); d = e.detail; }); document.body.append(box); const b = card(TAG, {}, D.hass, box);
  ok(!$(b, '.hdr') && d.name === 'AMS' && d.items.length === 1 && $(b, 'ha-card').classList.contains('boxed'), 'a box can take over the header', d); }
// a new hass without a change to the printer does not redraw
{ let n = 0; const r = c._render.bind(c); c._render = () => { n++; r(); }; c.hass = {...D.hass, states: {...D.S, 'light.x': {state: 'on'}}}; eq(n, 0, 'no redraw for other entities'); }
{ window.location.hash = ''; fire($(c, '.hdr [data-h="1"]')); eq(window.location.hash, '#stock', 'the stock link navigates'); }
ok(/groups/.test(throws(() => document.createElement(TAG).setConfig({groups: [{name: 'x'}]}))), 'wrong groups are named');
{ const F = demo(NOW, {lang: 'fr'}); F.S[F.ids.filament_change_status].state = 'cold_pull'; ok(/integration:cold_pull/.test(text($(card(TAG, {}, F.hass), '.hdr'))), 'other languages use the integration\'s texts'); }
done('test-ams.mjs');
