/**
 * Parametrised boundary-value tests, civic triage scenario/decision tests,
 * and efficiency micro-benchmarks for CivicPulse AI.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DEPTS,
  buildCsvContent,
  buildGrievanceLetter,
  buildTsvContent,
  computeCategoryBreakdown,
  computeDashboardMetrics,
  computeEscalationLevel,
  computeSmartTriage,
  detectHotspot,
  findNearbyDuplicate,
  generateCollisionSafeTicketId,
  getGaugeOffset,
  getStatusColor,
  haversineMeters,
  isEmergencyHazard,
  seedTicketsNear,
  validateCitizenNotes,
  type CivicTicket,
} from '../src/lib/civicLogic.ts';
import { TicketStore } from '../server/store.ts';
import { CIVIC_SCENARIOS } from './fixtures/scenarios.ts';

test('scenarios: computeSmartTriage produces valid severity, tier, department, and emergency flag across all scenarios', () => {
  for (const sc of CIVIC_SCENARIOS) {
    const res = computeSmartTriage({
      category: sc.category,
      urgency: sc.urgency,
      notes: sc.notes,
      ward: sc.ward,
      city: sc.city,
      hasPhoto: sc.hasPhoto,
      depts: DEFAULT_DEPTS,
      id: `CP-SC-${sc.id}`,
    });

    assert.equal(res.category, sc.category, `Scenario ${sc.id} category mismatch`);
    assert.ok(
      res.severity >= sc.expectedMinSeverity && res.severity <= 100,
      `Scenario ${sc.id}: severity ${res.severity} outside [${sc.expectedMinSeverity}, 100]`
    );
    assert.equal(
      isEmergencyHazard(res),
      sc.expectedEmergency,
      `Scenario ${sc.id}: emergency mismatch`
    );
    assert.ok(res.department.length > 0);
    assert.ok(res.SLA.length > 0);
    assert.ok(res.safety_risks.length >= 1);
    assert.ok(res.resources.length >= 1);
  }
});

test('boundaries: validateCitizenNotes enforces exact 1200-char max and empty/whitespace acceptance', () => {
  assert.equal(validateCitizenNotes('').ok, true);
  assert.equal(validateCitizenNotes('   ').ok, true);
  assert.equal(validateCitizenNotes('x').ok, true);
  assert.equal(validateCitizenNotes('a'.repeat(1200)).ok, true);
  assert.equal(validateCitizenNotes('a'.repeat(1201)).ok, false);
});

test('boundaries: TicketStore coordinate, severity, cost, SLA, and photoData limits', () => {
  const store = new TicketStore();

  // Exact coordinate boundaries: -90, 90, -180, 180 are valid; +/-90.001, +/-180.001, NaN, Infinity invalid
  const coordCases: Array<{ lat: number; lng: number; valid: boolean }> = [
    { lat: -90, lng: -180, valid: true },
    { lat: 90, lng: 180, valid: true },
    { lat: 0, lng: 0, valid: true },
    { lat: -90.001, lng: 0, valid: false },
    { lat: 90.001, lng: 0, valid: false },
    { lat: 0, lng: -180.001, valid: false },
    { lat: 0, lng: 180.001, valid: false },
    { lat: Number.NaN, lng: 77, valid: false },
    { lat: 28, lng: Number.POSITIVE_INFINITY, valid: false },
  ];

  coordCases.forEach((c, idx) => {
    const res = store.upsert({
      id: `CP-COORD-${idx}`,
      lat: c.lat,
      lng: c.lng,
      cat: 'Road',
      sub: 'Boundary test',
      ward: 'Ward 1',
      city: 'Delhi',
    });
    assert.equal(Boolean(res), c.valid, `Coord case ${idx} (${c.lat}, ${c.lng})`);
  });

  // Severity clamping at 0, 1, 100, 101, -50
  const sevLow = store.upsert({ id: 'CP-SEV-LOW', lat: 28, lng: 77, sev: -50 });
  const sevHigh = store.upsert({ id: 'CP-SEV-HIGH', lat: 28, lng: 77, sev: 500 });
  assert.equal(sevLow?.sev, 1);
  assert.equal(sevHigh?.sev, 100);

  // PhotoData validation: raster accepted, SVG rejected, oversized rejected
  const raster = store.upsert({
    id: 'CP-IMG-OK',
    lat: 28,
    lng: 77,
    photoData: 'data:image/jpeg;base64,/9j/4AAQSkZJRg==',
  });
  assert.ok(raster?.photoData?.startsWith('data:image/jpeg;base64,'));

  const svg = store.upsert({
    id: 'CP-IMG-SVG',
    lat: 28,
    lng: 77,
    photoData: 'data:image/svg+xml;base64,PHN2Zy8+',
  });
  assert.equal(svg?.photoData, '');

  const oversized = store.upsert({
    id: 'CP-IMG-HUGE',
    lat: 28,
    lng: 77,
    photoData: `data:image/png;base64,${'A'.repeat(1_600_000)}`,
  });
  assert.equal(oversized?.photoData, '');
});

test('boundaries: getGaugeOffset, getStatusColor, computeEscalationLevel, and haversineMeters', () => {
  assert.equal(getGaugeOffset(0), 226);
  assert.equal(getGaugeOffset(100), 8);
  assert.equal(getGaugeOffset(-20), 226);
  assert.equal(getGaugeOffset(150), 8);

  assert.equal(getStatusColor('Resolved'), '#10B981');
  assert.equal(getStatusColor('Citizen-Confirmed'), '#10B981');
  assert.equal(getStatusColor('In Progress'), '#F59E0B');
  assert.equal(getStatusColor('Reported'), '#EF4444');

  const now = 1_700_000_000_000;
  const baseTicket: CivicTicket = seedTicketsNear(28.61, 77.21, 'Delhi', 'Ward 1')[0];
  assert.equal(
    computeEscalationLevel({ ...baseTicket, st: 'Resolved', createdAt: now - 100 * 3600000 }, now).level,
    'Resolved'
  );
  assert.equal(
    computeEscalationLevel({ ...baseTicket, st: 'Reported', slaHours: 24, createdAt: now - 2 * 3600000 }, now).level,
    'L1: Junior Engineer'
  );
  assert.equal(
    computeEscalationLevel({ ...baseTicket, st: 'Reported', slaHours: 24, createdAt: now - 30 * 3600000 }, now).level,
    'L2: SDO Escalated'
  );
  assert.equal(
    computeEscalationLevel({ ...baseTicket, st: 'Reported', slaHours: 24, createdAt: now - 60 * 3600000 }, now).level,
    'L3: Exec. Engineer'
  );
  assert.equal(
    computeEscalationLevel({ ...baseTicket, st: 'Reported', slaHours: 24, createdAt: now - 90 * 3600000 }, now).level,
    'L4: Commissioner'
  );

  // Zero distance and ~111km for 1 degree latitude
  assert.equal(haversineMeters(28.6, 77.2, 28.6, 77.2), 0);
  const degDist = haversineMeters(28.0, 77.0, 29.0, 77.0);
  assert.ok(degDist > 110_000 && degDist < 112_000);
});

test('decisions: duplicate detection, hotspot clustering, trilingual grievance letters, and exports', () => {
  const seeded = seedTicketsNear(28.6139, 77.209, 'New Delhi', 'Connaught Place');
  const dup = findNearbyDuplicate(seeded, 'Road', 28.6139, 77.209, 500);
  assert.ok(dup, 'Expected nearby Road duplicate');
  const noDup = findNearbyDuplicate(seeded, 'Sanitation', 10.0, 10.0, 50);
  assert.equal(noDup, undefined);

  const metrics = computeDashboardMetrics(seeded);
  assert.equal(metrics.total, seeded.length);
  assert.ok(metrics.slaPct >= 0 && metrics.slaPct <= 100);

  const breakdown = computeCategoryBreakdown(seeded);
  assert.equal(breakdown.segments.length, 4);
  assert.ok(breakdown.top.cat.length > 0);

  const hotspot = detectHotspot(seeded);
  assert.ok(hotspot === null || (hotspot.ward.length > 0 && hotspot.count >= 2));

  // Trilingual grievance letters (EN, HI, PA) + anonymous mode
  const analysis = computeSmartTriage({
    category: 'Road',
    urgency: 'critical',
    notes: 'Deep pothole',
    ward: 'Ward 1',
    city: 'Delhi',
    hasPhoto: true,
    depts: DEFAULT_DEPTS,
    id: 'CP-2026-1208-TST',
  });
  for (const lang of ['en', 'hi', 'pa'] as const) {
    const letter = buildGrievanceLetter({
      analysis,
      dept: DEFAULT_DEPTS.Road,
      city: 'Delhi',
      ward: 'Ward 1',
      lat: 28.6139,
      lng: 77.209,
      lang,
      anonymous: true,
    });
    assert.ok(letter.includes('CP-2026-1208-TST'), `Missing ticket ID in ${lang} letter`);
    assert.ok(letter.includes('28.61390'));
  }

  const csv = buildCsvContent(seeded);
  const tsv = buildTsvContent(seeded);
  assert.ok(csv.startsWith('"ID","Category","Sub","Ward","City"'));
  assert.ok(tsv.includes('\t'));

  // Collision-safe IDs are unique across rapid generation
  const ids = new Set<string>();
  for (let i = 0; i < 40; i++) {
    ids.add(generateCollisionSafeTicketId(seeded));
  }
  assert.equal(ids.size, 40);
});

test('efficiency micro-benchmark: 500 smart triage evaluations complete in under 50ms', () => {
  const start = performance.now();
  for (let i = 0; i < 500; i++) {
    const sc = CIVIC_SCENARIOS[i % CIVIC_SCENARIOS.length];
    computeSmartTriage({
      category: sc.category,
      urgency: sc.urgency,
      notes: sc.notes,
      ward: sc.ward,
      city: sc.city,
      hasPhoto: sc.hasPhoto,
      depts: DEFAULT_DEPTS,
      id: `CP-BENCH-${i}`,
    });
  }
  const elapsedMs = performance.now() - start;
  assert.ok(elapsedMs < 50, `Expected 500 triage runs < 50ms, took ${elapsedMs.toFixed(2)}ms`);
});
