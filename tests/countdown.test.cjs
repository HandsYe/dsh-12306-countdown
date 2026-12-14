const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const manifest = require('../package.json');
let definition;
const context = { window: { __ModuleLoader__: { load(value) { definition = value; } } }, console, setInterval, clearInterval, setTimeout, clearTimeout };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8'), context);
const requestedModules = [];
const pluginModule = definition.factory((id) => {
  requestedModules.push(id);
  if (id === 'react-dom/client') return { createRoot() { return { render() {}, unmount() {} }; } };
  if (id === 'react-dom') return { createPortal() {} };
  if (id === 'react') return { Component: class {}, createElement() {} };
  throw new Error('Unexpected browser module: ' + id);
});
assert.equal(definition.id, manifest.name);
assert.equal(pluginModule.name, manifest.name);
assert.deepEqual([...pluginModule.inject], ['slots', 'locale']);
const logic = pluginModule._test;
const settings = { saleTime: '08:00', holidaysText: '春节|2027-02-06|2027-02-12' };

test('loads createRoot from the React 19 client entry', () => {
  assert.ok(requestedModules.includes('react-dom/client'));
  assert.equal(requestedModules.includes('react-dom'), false);
});

test('uses a 15-day inclusive presale period for outbound and return', () => {
  const snapshot = logic.getSnapshot(new Date(2027, 1, 1, 12), settings);
  assert.equal(snapshot.trips[0].saleAt.getFullYear(), 2027);
  assert.equal(snapshot.trips[0].saleAt.getMonth(), 0);
  assert.equal(snapshot.trips[0].saleAt.getDate(), 23);
  assert.equal(snapshot.trips[1].saleAt.getDate(), 29);
  assert.equal(snapshot.trips[0].saleAt.getHours(), 8);
});

test('shows only from five days before the holiday', () => {
  assert.equal(logic.getSnapshot(new Date(2027, 0, 31, 23, 59, 59), settings), null);
  assert.ok(logic.getSnapshot(new Date(2027, 1, 1, 0, 0, 0), settings));
});

test('hides after the full fifth day following the holiday', () => {
  assert.ok(logic.getSnapshot(new Date(2027, 1, 17, 23, 59, 59), settings));
  assert.equal(logic.getSnapshot(new Date(2027, 1, 18, 0, 0, 0), settings), null);
});

test('marks return sale open exactly at station sale time', () => {
  const longHoliday = { saleTime: '08:00', holidaysText: '长假|2027-01-23|2027-02-06' };
  const before = logic.getSnapshot(new Date(2027, 0, 23, 7, 59, 59), longHoliday);
  const at = logic.getSnapshot(new Date(2027, 0, 23, 8, 0, 0), longHoliday);
  assert.equal(before.trips[1].status, 'counting');
  assert.equal(before.trips[1].remainingMs, 1000);
  assert.equal(at.trips[1].status, 'onSale');
  assert.equal(at.trips[1].remainingMs, 0);
});

test('uses destination station sale time for the return trip', () => {
  const result = logic.getSnapshot(new Date(2027, 0, 20), { saleTime: '08:00', returnSaleTime: '14:30', holidaysText: '春节|2027-02-06|2027-02-12' }, true);
  assert.equal(result.trips[0].saleAt.getHours(), 8);
  assert.equal(result.trips[1].saleAt.getHours(), 14);
  assert.equal(result.trips[1].saleAt.getMinutes(), 30);
});

test('supports an outbound travel date before the holiday', () => {
  const result = logic.getSnapshot(new Date(2026, 11, 1), { saleTime: '08:00', outboundDaysBefore: 5, returnDaysBefore: 2, holidaysText: '元旦|2027-01-01|2027-01-03' }, true);
  assert.equal(result.trips[0].date.getTime(), logic.parseDate('2026-12-27').getTime());
  assert.equal(result.trips[0].saleAt.getTime(), new Date(2026, 11, 13, 8, 0).getTime());
  assert.equal(result.trips[1].date.getTime(), logic.parseDate('2027-01-01').getTime());
});

test('keeps both trips when outbound and return dates coincide', () => {
  const result = logic.getSnapshot(new Date(2026, 11, 27), { saleTime: '10:30', holidaysText: '元旦|2027-01-01' });
  assert.equal(result.trips.length, 2);
  assert.equal(result.trips[0].kind, 'outbound');
  assert.equal(result.trips[1].kind, 'returning');
  assert.equal(result.trips[0].saleAt.getHours(), 10);
});

test('validates malformed and impossible dates', () => {
  assert.equal(logic.parseDate('2027-02-30'), null);
  assert.equal(logic.parseHolidays('bad|2027-02-06|2027-02-01'), null);
  assert.equal(logic.parseHolidays('bad|not-a-date'), null);
});

test('rounds partial seconds up and splits days', () => {
  assert.deepEqual({ ...logic.formatDuration(90061001) }, { days: 1, clock: '01:01:02' });
  assert.deepEqual({ ...logic.formatDuration(-1) }, { days: 0, clock: '00:00:00' });
});

test('parses official station records and effective sale times', () => {
  const stations = logic.parseStations('@bjb|北京北|VAP|beijingbei|bjb|0@bjd|北京东|BOP|beijingdong|bjd|1');
  assert.equal(stations.length, 2); assert.equal(stations[0].name, '北京北'); assert.equal(stations[1].code, 'BOP');
  const data = [
    { station_name: '北京', sale_time: '0800', start_date: '20200101', stop_date: '20261231' },
    { station_name: '北京', sale_time: '1230', start_date: '20270101', stop_date: '20991231' },
  ];
  assert.equal(logic.selectSaleTime(data, '北京', new Date(2027, 0, 2)), '12:30');
  assert.equal(logic.selectSaleTime(data, '上海', new Date(2027, 0, 2)), null);
});

test('groups consecutive holidays, ignores workdays, and preserves future manual entries', () => {
  const payload = { code: 0, holiday: {
    a: { holiday: true, name: '元旦', date: '2027-01-01' },
    b: { holiday: true, name: '元旦', date: '2027-01-02' },
    c: { holiday: false, name: '补班', target: '元旦', date: '2027-01-03' },
    d: { holiday: true, name: '初一', date: '2027-02-06' },
    e: { holiday: true, name: '初二', date: '2027-02-07' },
    f: { holiday: false, name: '春节后补班', target: '春节', date: '2027-02-08' },
  } };
  const fetched = logic.parseHolidayPayload(payload);
  assert.equal(fetched.length, 2); assert.equal(logic.parseDate('2027-01-02').getTime(), fetched[0].end.getTime());
  assert.equal(fetched[1].name, '春节'); assert.equal(logic.parseDate('2027-02-07').getTime(), fetched[1].end.getTime());
  const merged = logic.mergeHolidays('家庭旅行|2027-03-01|2027-03-02\n元旦|2026-01-01|2026-01-01\n初一|2027-02-06|2027-02-06', fetched, new Date(2026, 11, 1));
  assert.ok(merged.includes('家庭旅行|2027-03-01|2027-03-02'));
  assert.ok(merged.includes('元旦|2027-01-01|2027-01-02'));
  assert.ok(!merged.includes('元旦|2026-01-01|2026-01-01'));
  assert.ok(!merged.includes('初一|'));
  assert.ok(merged.includes('春节|2027-02-06|2027-02-07'));
});

test('requires two holiday sources to agree exactly', () => {
  const primary = { code: 0, holiday: { a: { holiday: true, name: '元旦', date: '2027-01-01' }, b: { holiday: true, name: '元旦', date: '2027-01-02' } } };
  const secondary = { days: [{ date: '2027-01-01', name: '元旦', isOffDay: true }, { date: '2027-01-02', name: '元旦', isOffDay: true }, { date: '2027-01-03', name: '元旦', isOffDay: false }] };
  const first = logic.parseHolidayPayload(primary); const second = logic.parseSecondaryHolidayPayload(secondary);
  assert.equal(logic.validateHolidaySources(first, second).length, 1);
  assert.equal(logic.validateHolidaySources(first, [{ name: '元旦', start: logic.parseDate('2027-01-01'), end: logic.parseDate('2027-01-03') }]), null);
});

test('preview selects only current or future holidays, never past holidays', () => {
  const settings = { saleTime: '08:00', holidaysText: '元旦|2026-01-01\n春节|2027-02-06|2027-02-12' };
  assert.equal(logic.getSnapshot(new Date(2026, 11, 1), settings, true).holiday.name, '春节');
  assert.equal(logic.getSnapshot(new Date(2027, 1, 13), settings, true), null);
});


test('keeps a same-name manual holiday distinct from verified remote data', () => {
  const remote = [{ name: '元旦', start: logic.parseDate('2027-01-01'), end: logic.parseDate('2027-01-03') }];
  const merged = logic.mergeHolidays('元旦|2026-12-30|2026-12-31', remote, new Date(2026, 11, 1), '元旦|2026-01-01|2026-01-03');
  assert.ok(merged.includes('元旦|2026-12-30|2026-12-31'));
  assert.ok(merged.includes('元旦|2027-01-01|2027-01-03'));
});

test('shows every overlapping active holiday instead of dropping later entries', () => {
  const snapshots = logic.getSnapshots(new Date(2027, 0, 1), { saleTime: '08:00', holidaysText: '元旦|2027-01-01|2027-01-03\n家庭旅行|2027-01-02|2027-01-04' });
  assert.equal(snapshots.length, 2);
  assert.equal(snapshots[0].holiday.name, '元旦');
  assert.equal(snapshots[1].holiday.name, '家庭旅行');
});

test('normalizes update metadata without changing manual holidays', () => {
  const value = logic.normalizeSettings({ holidaysText: '家庭旅行|2027-03-01', saleTimeUpdatedAt: '2026-12-01T00:00:00.000Z', saleTimeFrom: '北京', saleTimeTo: '上海' });
  assert.equal(value.saleTimeFrom, '北京');
  assert.equal(value.saleTimeTo, '上海');
  assert.equal(value.remoteHolidaysText, '');
  assert.ok(value.holidaysText.includes('家庭旅行'));
});

test('skips a holiday opted out of ticket grabbing and selects the next enabled one', () => {
  const value = { saleTime: '08:00', holidaysText: '元旦|2027-01-01|2027-01-03\n春节|2027-02-06|2027-02-12', disabledHolidays: ['元旦|2027-01-01|2027-01-03'] };
  const preview = logic.getSnapshot(new Date(2026, 11, 1), value, true);
  assert.equal(preview.holiday.name, '春节');
  const active = logic.getSnapshots(new Date(2027, 0, 1), value);
  assert.equal(active.length, 0);
});

test('returns no countdown when every holiday is disabled, and restores it when re-enabled', () => {
  const disabled = { ...settings, disabledHolidays: ['春节|2027-02-06|2027-02-12'] };
  assert.equal(logic.getSnapshot(new Date(2027, 1, 1), disabled), null);
  assert.equal(logic.getSnapshot(new Date(2026, 11, 1), disabled, true), null);
  assert.equal(logic.getSnapshot(new Date(2027, 1, 1), { ...disabled, disabledHolidays: [] }).holiday.name, '春节');
});

test('normalizes and deduplicates persistent holiday opt-out keys', () => {
  const value = logic.normalizeSettings({ disabledHolidays: [' 元旦 | 2027-01-01 | 2027-01-03 ', '元旦|2027-01-01|2027-01-03', 'bad', 42] });
  assert.deepEqual([...value.disabledHolidays], ['元旦|2027-01-01|2027-01-03']);
});

test('keeps holiday opt-outs when verified remote data refreshes the holiday text', () => {
  const current = logic.normalizeSettings({ holidaysText: '元旦|2027-01-01|2027-01-03', disabledHolidays: ['元旦|2027-01-01|2027-01-03'] });
  const remote = [{ name: '元旦', start: logic.parseDate('2027-01-01'), end: logic.parseDate('2027-01-03') }, { name: '春节', start: logic.parseDate('2027-02-06'), end: logic.parseDate('2027-02-12') }];
  const next = logic.normalizeSettings({ ...current, holidaysText: logic.mergeHolidays(current.holidaysText, remote, new Date(2026, 11, 1), current.holidaysText) });
  assert.deepEqual([...next.disabledHolidays], ['元旦|2027-01-01|2027-01-03']);
  assert.equal(logic.getSnapshot(new Date(2026, 11, 1), next, true).holiday.name, '春节');
});

test('standalone fallback: module exposes slots and the ticket toggle hook is optional', () => {
  assert.equal(pluginModule.inject.includes('slots'), true);
  assert.equal(pluginModule.inject.includes('layout'), false);
});

test('clamps card position to viewport', () => {
  assert.deepEqual({ ...logic.clampPosition({ x: 900, y: -20 }, 800, 600, { width: 400, height: 200 }) }, { x: 392, y: 8 });
});
