import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_RECORDS } from '../data/records';
import { INDIA_STATES_AND_UTS } from '../data/states';
import {
  buildSpeechScript,
  buildStateComparisonSummary,
  calculateChecklistProgress,
  computeDocumentUnlocks,
  computeKindBreakdown,
  computeRegionCoverage,
  computeSectorDistribution,
  estimateAnnualBenefits,
  evaluateEligibility,
  filterCivicRecords,
  getComplianceSchedule,
  getPathForRoute,
  matchRecordsForPersona,
  parseRouteFromPath,
} from './schemeLogic';

test('dataset covers Central schemes, Policies, Compliances, and all 36 States & UTs', () => {
  assert.equal(INDIA_STATES_AND_UTS.length, 36);
  const stateCodesWithRecords = new Set(
    ALL_RECORDS.filter((r) => r.jurisdiction !== 'Central').map((r) => r.jurisdiction)
  );
  for (const state of INDIA_STATES_AND_UTS) {
    assert.ok(
      stateCodesWithRecords.has(state.code),
      `Expected at least one curated record for ${state.name} (${state.code})`
    );
  }
});

test('filterCivicRecords scopes properly by selected state and Central schemes', () => {
  const mhPlusCentral = filterCivicRecords(ALL_RECORDS, {
    stateCode: 'MH',
    onlySelectedState: false,
  });
  assert.ok(mhPlusCentral.some((r) => r.jurisdiction === 'Central'));
  assert.ok(mhPlusCentral.some((r) => r.jurisdiction === 'MH'));
  assert.equal(
    mhPlusCentral.some((r) => r.jurisdiction === 'TN'),
    false
  );

  const mhOnly = filterCivicRecords(ALL_RECORDS, {
    stateCode: 'MH',
    onlySelectedState: true,
  });
  assert.ok(mhOnly.length >= 2);
  assert.ok(mhOnly.every((r) => r.jurisdiction === 'MH'));
});

test('filterCivicRecords matches search queries across titles and portals', () => {
  const gstMatches = filterCivicRecords(ALL_RECORDS, { query: 'gst.gov.in' });
  assert.ok(gstMatches.some((r) => r.id === 'gst-return-compliance'));

  const ladkiMatches = filterCivicRecords(ALL_RECORDS, { query: 'Ladki Bahin' });
  assert.ok(ladkiMatches.some((r) => r.id === 'mh-ladki-bahin'));
});

test('evaluateEligibility handles unanswered, eligible, conditional, and ineligible states', () => {
  const pmKisan = ALL_RECORDS.find((r) => r.id === 'pm-kisan')!;
  assert.equal(evaluateEligibility(pmKisan, {}).status, 'unanswered');

  const eligible = evaluateEligibility(pmKisan, {
    land: 'yes',
    tax: 'no-tax',
    ekyc: 'linked',
  });
  assert.equal(eligible.status, 'eligible');

  const conditional = evaluateEligibility(pmKisan, {
    land: 'yes',
    tax: 'no-tax',
    ekyc: 'pending',
  });
  assert.equal(conditional.status, 'conditional');
  assert.ok(conditional.notes.length > 0);

  const ineligible = evaluateEligibility(pmKisan, {
    land: 'no',
    tax: 'no-tax',
    ekyc: 'linked',
  });
  assert.equal(ineligible.status, 'ineligible');
});

test('calculateChecklistProgress computes accurate percentages and next pending step', () => {
  const pmKisan = ALL_RECORDS.find((r) => r.id === 'pm-kisan')!;
  const none = calculateChecklistProgress(pmKisan, []);
  assert.equal(none.completed, 0);
  assert.equal(none.percent, 0);
  assert.equal(none.nextStepTitle, pmKisan.actionSteps[0].title);

  const half = calculateChecklistProgress(pmKisan, [
    pmKisan.actionSteps[0].id,
    pmKisan.actionSteps[1].id,
  ]);
  assert.equal(half.completed, 2);
  assert.equal(half.percent, 50);
  assert.equal(half.nextStepTitle, pmKisan.actionSteps[2].title);
});

test('chart aggregation utilities sum consistently', () => {
  const sectors = computeSectorDistribution(ALL_RECORDS);
  const sectorSum = sectors.reduce((acc, s) => acc + s.count, 0);
  assert.equal(sectorSum, ALL_RECORDS.length);

  const kinds = computeKindBreakdown(ALL_RECORDS);
  const kindSum = kinds.reduce((acc, k) => acc + k.count, 0);
  assert.equal(kindSum, ALL_RECORDS.length);

  const regions = computeRegionCoverage(INDIA_STATES_AND_UTS, ALL_RECORDS);
  const statesSum = regions.reduce((acc, r) => acc + r.statesCount, 0);
  assert.equal(statesSum, 36);
});

test('buildSpeechScript includes Hindi title when language is hi', () => {
  const pmKisan = ALL_RECORDS.find((r) => r.id === 'pm-kisan')!;
  const hiScript = buildSpeechScript(pmKisan, 'hi');
  assert.ok(hiScript.includes('पीएम-किसान सम्मान निधि'));
});

test('matchRecordsForPersona scopes Central and State records accurately', () => {
  const farmerMh = matchRecordsForPersona(ALL_RECORDS, 'farmer', 'MH');
  assert.ok(farmerMh.some((r) => r.id === 'pm-kisan'));
  assert.equal(farmerMh.some((r) => r.jurisdiction === 'TG'), false);

  const womanMh = matchRecordsForPersona(ALL_RECORDS, 'woman', 'MH');
  assert.ok(womanMh.some((r) => r.id === 'mh-ladki-bahin'));
  assert.ok(womanMh.some((r) => r.id === 'sukanya-samriddhi'));
});

test('computeDocumentUnlocks calculates readiness count for Aadhaar holders', () => {
  const result = computeDocumentUnlocks(ALL_RECORDS, ['aadhaar']);
  assert.ok(result.readyCount >= 40);
  const aadhaarRow = result.docCounts.find((d) => d.id === 'aadhaar')!;
  assert.equal(aadhaarRow.owned, true);
  assert.ok(aadhaarRow.count >= 40);
});

test('parseRouteFromPath and getPathForRoute map multi-page URLs cleanly', () => {
  assert.deepEqual(parseRouteFromPath('/'), { page: 'overview' });
  assert.deepEqual(parseRouteFromPath('/finder/'), { page: 'finder' });
  assert.deepEqual(parseRouteFromPath('/compliances'), { page: 'compliances' });
  assert.deepEqual(parseRouteFromPath('/states'), { page: 'states' });
  assert.deepEqual(parseRouteFromPath('/scheme/pm-kisan'), {
    page: 'detail',
    detailId: 'pm-kisan',
  });
  assert.equal(getPathForRoute('compliances'), '/compliances');
  assert.equal(getPathForRoute('detail', 'gst-return-compliance'), '/scheme/gst-return-compliance');
});

test('estimateAnnualBenefits computes annual rupee support & grants for citizen profiles', () => {
  const mhWoman = estimateAnnualBenefits(ALL_RECORDS, {
    persona: 'woman',
    incomeTier: 'under-2.5l',
    stateCode: 'MH',
    ageGroup: 'adult',
  });
  assert.ok(mhWoman.matchedCount >= 2);
  assert.ok(mhWoman.annualCashTotalInr >= 18000);
  assert.ok(mhWoman.breakdown.some((b) => b.id === 'mh-ladki-bahin'));

  const seniorFarmer = estimateAnnualBenefits(ALL_RECORDS, {
    persona: 'farmer',
    incomeTier: 'under-2.5l',
    stateCode: 'ALL',
    ageGroup: 'senior',
  });
  assert.ok(seniorFarmer.oneTimeGrantOrCoverTotalInr >= 500000);
});

test('getComplianceSchedule classifies monthly, annual, and registration obligations', () => {
  const schedule = getComplianceSchedule(ALL_RECORDS);
  assert.ok(schedule.counts.all >= 5);
  assert.ok(schedule.counts.monthly >= 2);
  assert.ok(schedule.counts.annual >= 2);
  assert.ok(schedule.entries.some((e) => e.record.id === 'gst-return-compliance' && e.cadence === 'monthly'));
});

test('buildStateComparisonSummary compares two Indian States accurately', () => {
  const mh = INDIA_STATES_AND_UTS.find((s) => s.code === 'MH')!;
  const tn = INDIA_STATES_AND_UTS.find((s) => s.code === 'TN')!;
  const summary = buildStateComparisonSummary(ALL_RECORDS, mh, tn);
  assert.ok(summary.centralCount >= 10);
  assert.ok(summary.stateARecords.length >= 1);
  assert.ok(summary.stateBRecords.length >= 1);
});
