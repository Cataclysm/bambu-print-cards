// A made-up H2C with two AMS 2 Pro, two AMS HT, hotend rack, track switch and filament inventory. Shared by the tests and the preview pictures.
// Entity ids are deliberately not English: the cards must find everything through the device and the translation keys.
export const DEV = 'printer1', PRE = 'sensor.h2c_00m00a000000000';
export function demo(now, {offline = false, running = true, lang = 'en', track = true} = {}) {
  const S = {}, entities = {}, devices = {}, iso = m => new Date(now - m * 6e4).toISOString(), ids = {};
  const add = (id, dev, key, state, attributes = {}, ago = 30) => { const gone = offline && dev !== 'inv';
    S[id] = {entity_id: id, state: gone ? 'unavailable' : String(state), attributes: gone ? {friendly_name: id} : {friendly_name: id, ...attributes}, last_changed: iso(ago), last_updated: iso(ago)};
    entities[id] = {entity_id: id, device_id: dev, platform: 'bambu_lab', translation_key: key}; ids[key] ??= id; return id; };
  const device = (id, name, model, via = DEV) => { devices[id] = {id, name, model, name_by_user: null, via_device_id: via}; };
  device(DEV, 'H2C_00M00A000000000', 'H2C', null);
  add(`${PRE}_druckstatus`, DEV, 'print_status', running ? 'running' : 'idle', {}, 80);
  add(`${PRE}_name_der_aufgabe`, DEV, 'subtask_name', 'Cable_clip_set', {}, 80);
  add(`${PRE}_druckfortschritt`, DEV, 'print_progress', 50, {unit_of_measurement: '%'}, 1);
  add(`${PRE}_gewicht`, DEV, 'print_weight', 120, {unit_of_measurement: 'g', 'AMS 1 Tray 2': 100, 'AMS HT 2': 20}, 80);
  add(`${PRE}_drucklange`, DEV, 'print_length', 40.2, {unit_of_measurement: 'm'});
  add(`${PRE}_schichten`, DEV, 'total_layers', 180); add(`${PRE}_objekte`, DEV, 'printable_objects', 4); add(`${PRE}_ubersprungen`, DEV, 'skipped_objects', 1);
  add(`${PRE}_platte`, DEV, 'print_bed_type', 'textured_plate'); add(`${PRE}_profil`, DEV, 'speed_profile', 'standard');
  add(`${PRE}_aktive_duse`, DEV, 'active_nozzle', 'right');
  for (const [s, t] of [['left', 38], ['right', 221]]) { add(`${PRE}_${s}_typ`, DEV, `${s}_nozzle_type`, 'hardened_steel'); add(`${PRE}_${s}_grosse`, DEV, `${s}_nozzle_diameter`, 0.4); add(`${PRE}_${s}_temp`, DEV, `${s}_nozzle_temp`, t, {unit_of_measurement: '°C'}); }
  add(`${PRE}_linkes_fach`, DEV, 'left_extruder_tray', 'none');
  add(`${PRE}_rechtes_fach`, DEV, 'right_extruder_tray', 'Bambu PLA Matte', {name: 'Bambu PLA Matte', color: '#0078BFFF', cols: ['#0078BFFF']});
  add(`${PRE}_wechsel`, DEV, 'filament_change_status', 'filament_loaded');
  add('binary_sensor.h2c_hms', DEV, 'hms_errors', 'on', {Count: 1, '1-Code': '0701-2300', '1-Error': 'AMS B Slot 3: the feed resistance is too high.', '1-Severity': 'common'});
  add('image.h2c_cover', DEV, 'cover_image', iso(80), {entity_picture: '/api/image_proxy/image.h2c_cover?token=x'});
  if (track) { add(`${PRE}_weiche_1`, DEV, 'track_switch_input', 'empty'); add(`${PRE}_weiche_2`, DEV, 'track_switch_input', 'right', {ams_index: 0, tray_index: 1}); }
  const slot = (dev, id, name, type, color, rest = {}) => add(id, dev, 'tray', name, {type, color: `${color}FF`, cols: [`${color}FF`], remain: 0, tag_uid: '0000000000000000', tray_uuid: '0'.repeat(32), active: false, empty: false, ...rest});
  const rfid = (n, remain) => ({remain, tag_uid: `A${n}B2C3D400000100`, tray_uuid: `AA${n}0`.padEnd(32, 'F')});
  const none = {empty: true, type: '', color: '#00000000', cols: [], remain: -1, tag_uid: '', tray_uuid: ''};
  const unit = (dev, no, model, hum, temp, dry, slots) => { const b = `${PRE}_ams_${no}`; device(dev, `H2C_00M00A000000000_AMS_${no}`, model);
    add(`${b}_luftfeuchtigkeit`, dev, 'humidity', hum, {unit_of_measurement: '%'}); add(`${b}_temperatur`, dev, 'ams_temp', temp, {unit_of_measurement: '°C'}); add(`${b}_trocknung`, dev, 'remaining_drying_time', dry, {unit_of_measurement: 'min'});
    add(`${b}_duse`, dev, 'connected_nozzle', track ? 'track_switch' : no === 1 ? 'left' : 'right');
    slots.forEach((x, i) => slot(dev, `${b}_slot_${i + 1}`, ...x)); };
  unit('u2', 2, 'AMS 2 Pro', 21, 24.6, 0, [['Bambu PETG HF', 'PETG', '#1F79E5', rfid(5, 64)], ['Bambu PETG HF', 'PETG', '#FFFFFF', rfid(6, 9)], ['Generic ABS', 'ABS', '#D32941'], ['', '', '', none]]);
  unit('u1', 1, 'AMS 2 Pro', 18, 25.2, 0, [['Bambu PLA Basic', 'PLA', '#FFFFFF', rfid(1, 82)], ['Bambu PLA Matte', 'PLA', '#0078BF', {...rfid(2, 47), active: running}], ['Bambu PLA Silk+', 'PLA', '#F4A925', rfid(3, 100)], ['Generic PLA', 'PLA', '#101010']]);
  unit('u129', 129, 'AMS HT', 12, 26, 0, [['Generic TPU', 'TPU', '#7AC142']]);
  unit('u128', 128, 'AMS HT', 9, 65, 215, [['Bambu ABS', 'ABS', '#2B2B2D', rfid(8, 71)]]);
  device('x1', 'H2C_00M00A000000000_ExternalSpool', 'External Spool'); slot('x1', `${PRE}_extern`, 'Empty', 'Empty', '#000000', {...none, color: '#00000000'}); entities[`${PRE}_extern`].translation_key = 'external_spool';
  device('x2', 'H2C_00M00A000000000_ExternalSpool2', 'External Spool'); slot('x2', `${PRE}_extern2`, 'Generic PETG', 'PETG', '#F0E68C'); entities[`${PRE}_extern2`].translation_key = 'external_spool';
  device('rack', 'H2C_00M00A000000000_HotendRack', 'Hotend Rack');
  const R = [['docked', 'hardened_steel', .4, '#FFFFFFFF', 'Bambu PLA Basic', 41.2], ['mounted', 'hardened_steel', .4, '#0078BFFF', 'Bambu PLA Matte', 28.6], ['docked', 'high_flow_hardened_steel', .6, '#2B2B2DFF', 'Bambu ABS', 7.4], ['docked', 'tungsten_carbide', .4, null, null, 0], ['empty'], ['docked', 'hardened_steel', .2, '#D32941FF', 'Generic ABS', 3.1]];
  R.forEach(([s, t, d, c, f, hr], i) => { add(`${PRE}_rack_hotend_${i + 1}`, 'rack', 'hotend_rack_hotend', s, t ? {slot: i + 1, nozzle_type: t, nozzle_diameter: d, color: c, filament_name: f} : {}); add(`${PRE}_rack_hotend_${i + 1}_zeit`, 'rack', 'hotend_rack_hotend_used_time', hr ?? 'unknown', {unit_of_measurement: 'h'}); });
  device('inv', 'Filament Inventory', 'Filament Manager', null);
  const spool = (n, name, type, color, g) => ({id: n, rfid: `AA${n}0`.padEnd(32, 'F'), vendor: 'Bambu Lab', name, type, color: `${color}FF`, colors: [`${color}FF`], remaining_g: g, total_g: 1000, remaining_pct: Math.round(g / 10), note: ''});
  add('sensor.filamentbestand', 'inv', 'filament_inventory', 10, {spools: [spool(1, 'PLA Basic', 'PLA', '#FFFFFF', 820), spool(2, 'PLA Matte', 'PLA', '#0078BF', 470), spool(3, 'PLA Silk+', 'PLA', '#F4A925', 1000), spool(4, 'PLA Matte', 'PLA', '#7A4B2A', 1000),
    spool(5, 'PETG HF', 'PETG', '#1F79E5', 640), spool(6, 'PETG HF', 'PETG', '#FFFFFF', 90), spool(8, 'ABS', 'ABS', '#2B2B2D', 710), spool(9, 'ABS-GF', 'ABS-GF', '#C6C6C6', 1000), spool(7, 'PLA Basic', 'PLA', '#C00D1E', 0)]});
  const plain = (id, state, a) => { S[id] = {entity_id: id, state: String(state), attributes: {friendly_name: id, ...a}, last_changed: iso(1), last_updated: iso(1)}; };
  plain('sensor.plug_energy', 158.9, {unit_of_measurement: 'kWh', device_class: 'energy'}); plain('sensor.plug_power', 182, {unit_of_measurement: 'W', device_class: 'power'});
  plain('input_number.pla_matte', 18, {unit_of_measurement: '€/kg'}); plain('input_number.other', 20, {unit_of_measurement: '€/kg'}); plain('sensor.price', 0.3, {unit_of_measurement: '€/kWh'});

  // the recorder's history: jobs as [minutes ago, minutes long, name, grams per spool, how it ended]
  const jobs = [[80, running ? null : 60, 'Cable_clip_set', {'AMS 1 Tray 2': 100, 'AMS HT 2': 20}, 'finish', 182], [1500, 214, 'Drawer_organizer_v3', {'AMS 2 Tray 1': 186.2}, 'finish', 120], [2950, 47, 'Phone_stand', {'AMS 1 Tray 1': 31.4}, 'finish', 118],
    [3100, 26, 'Phone_stand', {'AMS 1 Tray 1': 31.4}, 'failed', 118], [5700, 512, 'Planter_large', {'AMS 1 Tray 2': 402.5, 'AMS 1 Tray 3': 38.1}, 'finish', 132], [8600, 96, 'Raspberry_Pi_case', {'AMS HT 1': 64.8}, 'finish', 205]];
  const H = {[ids.print_status]: [], [ids.subtask_name]: [], [ids.print_progress]: [], [ids.print_weight]: [], 'sensor.plug_energy': [], 'sensor.plug_power': []}, lu = m => (now - m * 6e4) / 1000;
  let kwh = 158.9 - jobs.reduce((a, [ago, len, , , , w]) => a + (len ?? ago) / 60 * w / 1000, 0);
  H['sensor.plug_energy'].push({s: kwh.toFixed(4), lu: lu(15000)});
  for (const [ago, len, name, w, end, watt] of [...jobs].reverse()) { const n = len ?? ago, sum = Object.values(w).reduce((a, b) => a + b, 0), g = +sum.toFixed(2);
    H[ids.subtask_name].push({s: name, lu: lu(ago + .1)}); H[ids.print_status].push({s: 'prepare', lu: lu(ago)}, {s: 'running', lu: lu(ago - .1)});
    H[ids.print_weight].push({s: '0', a: {}, lu: lu(ago)}, {s: String(g), a: {unit_of_measurement: 'g', ...w}, lu: lu(ago - .2)});
    for (let i = 0; i <= n; i++) { H['sensor.plug_energy'].push({s: (kwh + i / 60 * watt / 1000).toFixed(4), lu: lu(ago - i)}); H['sensor.plug_power'].push({s: String(Math.round(watt * (i < 6 ? 4 : 1) + 14 * Math.sin(i / 3) + 8 * Math.sin(i * 1.7))), lu: lu(ago - i)}); }
    kwh += n / 60 * watt / 1000; H[ids.print_progress].push({s: '0', lu: lu(ago)}, {s: len === null || end === 'failed' ? '50' : '100', lu: lu(ago - n + 1)});
    if (len !== null) H[ids.print_status].push({s: end, lu: lu(ago - len)}); }
  // details as the printer reports them, and slot names: constant over the whole time
  const history = m => Object.fromEntries(m.entity_ids.map(id => [id, (H[id] || (S[id] ? [{s: S[id].state, a: S[id].attributes, lu: lu(16000)}] : []))
    .filter((x, i, all) => (!m.end_time || x.lu * 1000 <= Date.parse(m.end_time)) && (x.lu * 1000 >= Date.parse(m.start_time) || !(all[i + 1]?.lu * 1000 <= Date.parse(m.start_time))))]));
  const calls = [], ws = async m => { calls.push(m); if (m.type === 'history/history_during_period') return history(m);
    if (m.type === 'energy/get_prefs') return {energy_sources: [{type: 'grid', number_energy_price: null, entity_energy_price: 'sensor.price'}]}; if (m.type === 'auth/sign_path') return {path: `${m.path}?signed`}; throw new Error(m.type); };
  const hass = {states: S, entities, devices, areas: {}, language: lang, locale: {language: lang, number_format: 'language', time_format: 'language', time_zone: 'server'}, config: {time_zone: 'UTC', currency: 'EUR'},
    callWS: ws, callApi: async () => ({files: [{filename: 'Drawer_organizer_v3.gcode.3mf', thumbnail_path: '00M/prints/drawer 1.png', modified: iso(1500), printer_device_id: DEV}, {filename: 'Other.3mf', thumbnail_path: 'x/other.png', modified: iso(1500), printer_device_id: 'someone'}]}),
    formatEntityState: s => `integration:${s.state}`};
  return {hass, ids, H, calls, S};
}
export const JOBS_CONFIG = {energy: 'sensor.plug_energy', power: 'sensor.plug_power', prices: {'PLA Matte': 'input_number.pla_matte', PETG: 25}, default_price: 'input_number.other'};
