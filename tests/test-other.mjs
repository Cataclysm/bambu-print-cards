// nozzles and hotend rack, filament stock
import {NOW, card, $, $$, text, ok, eq, done, X} from './setup.mjs';
import {demo, PRE} from './demo.mjs';
const D = demo(NOW), c = card('bambu-hotends-card', {}, D.hass), rows = $$(c, '.hr').map(text);
eq(rows.length, 8, 'two toolheads and six hotends');
ok(/^RHardened steel0\.4 mm · Hotend 2 · Bambu PLA Matte active221 °C$/.test(rows[1]), 'right toolhead: the hotend it holds and its filament', rows[1]);
ok(/mounted/.test(rows[3]) && /unused/.test(rows[5]) && /new$/.test(rows[5]) && /no hotend/.test(rows[6]), 'rack: mounted, unused, empty', rows);
{ const o = $$(card('bambu-hotends-card', {}, demo(NOW, {offline: true}).hass), '.hr').map(text); ok(!o.some(x => /no hotend|unused|mounted/.test(x)), 'printer off: dashes', o); }
{ const S = {}, ent = {}; for (const [k, v] of [['print_status', 'idle'], ['nozzle_type', 'stainless_steel'], ['nozzle_diameter', '0.4'], ['nozzle_temp', '25'], ['active_tray', 'none']]) { S[`sensor.a1_${k}`] = {state: v, attributes: {}}; ent[`sensor.a1_${k}`] = {platform: 'bambu_lab', device_id: 'a1', translation_key: k}; }
  const a = card('bambu-hotends-card', {}, {...D.hass, states: S, entities: ent, devices: {a1: {name: 'A1'}}}); eq($$(a, '.hr').map(text).length, 1, 'a printer with one nozzle'); ok(!$(a, '.sub'), 'and no rack'); }
const s = card('bambu-filament-stock-card', {prices: {'PLA Matte': 'input_number.pla_matte', PETG: 25}, default_price: 'input_number.other'}, D.hass), t = text($(s, 'ha-card'));
ok(/8 spools · 5\.7 kg · 1 nearly empty · 1 empty/.test(t), 'summary in the header', text($(s, '.hdr')));
eq($$(s, '.ig > .sub').map(e => e.firstChild.textContent), ['PLA', 'ABS', 'PETG'], 'by material family, ABS-GF with ABS');
ok($$(s, '.iv.ams').length === 6 && /AMS 2 Pro \(1\) · 2/.test(t), 'spools that are in an AMS say where', $$(s, '.iv.ams').length); ok(/PLA Matte ?€18\.00\/kg/.test(t) && /Others €20\.00\/kg/.test(t), 'prices', t.slice(-160));
ok(/No filament inventory/.test(text($(card('bambu-filament-stock-card', {}, {...D.hass, entities: {}}), 'ha-card'))), 'without inventory: says what to add');
ok(X.hex('#00000000') === '' && X.hex('F4A925FF') === '#F4A925' && X.hex('red;x') === '', 'colours are checked');
eq(Object.keys(X.TEXT.en).filter(k => !(k in X.TEXT.de)).concat(Object.keys(X.TEXT.de).filter(k => !(k in X.TEXT.en))), [], 'both languages have all texts');
done('test-other.mjs');
