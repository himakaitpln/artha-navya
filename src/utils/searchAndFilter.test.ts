import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_MEMBERS,
  BUREAU_UNITS,
  DEPARTMENT_UNITS,
  EXECUTIVE_MEMBERS,
  SEKBEN_MEMBERS,
} from '../data/lineup';
import {
  createInitialAccordionState,
  expandUnitForMember,
  filterUnitByQuery,
  formatIndex,
  getLineupStats,
  searchAndFilterMembers,
  toggleAccordionUnit,
} from './searchAndFilter';

test('dataset integrity: exactly 56 unique members with valid NIMs', () => {
  const stats = getLineupStats();
  assert.equal(stats.totalMembers, 56);
  assert.equal(stats.executiveCount, 2);
  assert.equal(stats.sekbenCount, 6);
  assert.equal(stats.departmentsMemberCount, 30);
  assert.equal(stats.bureausMemberCount, 18);
  assert.equal(stats.departmentCount, 4);
  assert.equal(stats.bureauCount, 3);
  assert.equal(stats.divisionCount, 15);

  const uniqueNims = new Set(ALL_MEMBERS.map((m) => m.nim));
  assert.equal(uniqueNims.size, 56);

  const indices = ALL_MEMBERS.map((m) => m.index);
  assert.deepEqual(
    indices,
    Array.from({ length: 56 }, (_, idx) => idx + 1)
  );
});

test('search by exact NIM returns single matching member', () => {
  const result = searchAndFilterMembers('202431034', 'all');
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'Muhammad Akmal Ramadhan');
  assert.equal(result[0].roleBadge, 'KABIRO');
});

test('search by partial name is case-insensitive and whitespace-tolerant', () => {
  const result = searchAndFilterMembers('  imam al asri  ', 'all');
  assert.equal(result.length, 1);
  assert.equal(result[0].nim, '202431157');

  const partial = searchAndFilterMembers('tamara', 'bureaus');
  assert.equal(partial.length, 1);
  assert.equal(partial[0].name, 'Tamara Nurul Dafyah');
});

test('category filtering isolates Executive & Sekben, Departments, and Bureaus', () => {
  assert.equal(
    searchAndFilterMembers('', 'exec_sekben').length,
    EXECUTIVE_MEMBERS.length + SEKBEN_MEMBERS.length
  );
  assert.equal(searchAndFilterMembers('', 'departments').length, 30);
  assert.equal(searchAndFilterMembers('', 'bureaus').length, 18);
  assert.equal(searchAndFilterMembers('', 'all').length, 56);
});

test('non-matching query returns empty array cleanly', () => {
  const result = searchAndFilterMembers('999999999', 'all');
  assert.equal(result.length, 0);
});

test('filterUnitByQuery filters divisions while preserving matching members', () => {
  const mediaCreative = BUREAU_UNITS[0];
  const filtered = filterUnitByQuery(mediaCreative, '202431054');
  assert.ok(filtered);
  assert.equal(filtered.divisions.length, 1);
  assert.equal(filtered.divisions[0].name, 'Divisi Graphic Designer');
  assert.equal(filtered.divisions[0].kadiv[0].name, 'Sony Abdullah');

  const noMatch = filterUnitByQuery(DEPARTMENT_UNITS[0], 'nonexistent-person');
  assert.equal(noMatch, null);
});

test('formatIndex zero-pads single digits cleanly', () => {
  assert.equal(formatIndex(1), '01');
  assert.equal(formatIndex(9), '09');
  assert.equal(formatIndex(56), '56');
});

test('accordions initialize collapsed by default across all 9 cabinet units', () => {
  const initial = createInitialAccordionState();
  const keys = Object.keys(initial);
  assert.equal(keys.length, 9);
  assert.equal(initial['pimpinan-umum'], false);
  assert.equal(initial['sekben'], false);
  for (const val of Object.values(initial)) {
    assert.equal(val, false);
  }
});

test('toggleAccordionUnit and expandUnitForMember update target accordion cleanly', () => {
  const initial = createInitialAccordionState();
  const toggled = toggleAccordionUnit(initial, 'dept-human-capital');
  assert.equal(toggled['dept-human-capital'], true);
  assert.equal(toggled['biro-media-creative'], false);

  const kabiro = searchAndFilterMembers('202431034', 'all')[0];
  const expanded = expandUnitForMember(initial, kabiro);
  assert.equal(expanded['biro-media-creative'], true);
  assert.equal(expanded['pimpinan-umum'], false);
});

test('filterUnitByQuery matches division names and all units carry descriptions, programKerja, and jobdesks', () => {
  const byDivision = filterUnitByQuery(BUREAU_UNITS[0], 'Graphic Designer');
  assert.ok(byDivision);
  assert.equal(byDivision.divisions.length, 1);
  assert.equal(byDivision.divisions[0].name, 'Divisi Graphic Designer');

  for (const unit of [...DEPARTMENT_UNITS, ...BUREAU_UNITS]) {
    assert.ok(unit.description.trim().length > 20);
    assert.ok(unit.programKerja.length >= 2);
    for (const division of unit.divisions) {
      assert.ok(division.jobdesk.trim().length > 20);
    }
  }
});
