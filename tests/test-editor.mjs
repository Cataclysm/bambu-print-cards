// The visual editor: every option of the README, both languages, and nothing changes that you did not change
import {NOW, ok, done} from './setup.mjs';
import {demo, DEV, JOBS_CONFIG} from './demo.mjs';
import {open, check, documented, same} from './editor-check.mjs';
const {hass} = demo(NOW), all = {printer: DEV, title: 'T', icon: 'mdi:printer-3d'}, t = n => `custom:bambu-${n}-card`;
const names = await check(ok, [
  {tag: 'bambu-print-jobs-card', config: {type: t('print-jobs'), ...all, ...JOBS_CONFIG, energy_price: 'sensor.price', days: 5, height: 300, details: '#print-job'}},
  {tag: 'bambu-print-jobs-card', config: {type: t('print-jobs'), title: false, energy_price: .3, details: false}},
  {tag: 'bambu-print-job-card', config: {type: t('print-job'), ...all, ...JOBS_CONFIG, header: false}},
  {tag: 'bambu-ams-overview-card', config: {type: t('ams-overview'), ...all, groups: [{name: 'Left', units: ['HT 1', 1]}, {units: [2]}], external: false, low: 10, stock_path: '/stock', inventory: 'sensor.stock', header: false}},
  {tag: 'bambu-hotends-card', config: {type: t('hotends'), ...all}},
  {tag: 'bambu-filament-stock-card', config: {type: t('filament-stock'), title: 'S', inventory: 'sensor.stock', low: 10, prices: {PETG: 20}, default_price: 18}}], hass);
ok(!documented().some(n => !names.has(n)), 'the editors have every option of the README', documented().filter(n => !names.has(n)));

const base = {type: t('print-jobs'), prices: {PETG: 25, PLA: 'input_number.pla'}};
let e = await open('bambu-print-jobs-card', base, hass);
ok(same(e.set('energy_price@', 'sensor.price'), {...base, energy_price: 'sensor.price'}) && same(e.set('energy_price', .3), {...base, energy_price: .3}), 'a price is a number or an entity, the one filled last counts');
e.remove('prices', 0); ok(same(e.config.prices, {PLA: 'input_number.pla'}), 'a price removed');
done('test-editor');
