import {
  ALL_MEMBERS,
  BUREAU_UNITS,
  CabinetUnit,
  DEPARTMENT_UNITS,
  EXECUTIVE_MEMBERS,
  FilterCategory,
  Member,
  SEKBEN_MEMBERS,
} from '../data/lineup';

export function normalizeQuery(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function memberMatchesQuery(member: Member, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const haystacks = [
    member.name.toLowerCase(),
    member.nim.toLowerCase(),
    member.roleBadge.toLowerCase(),
    member.roleTitle.toLowerCase(),
    member.unitName?.toLowerCase() ?? '',
    member.divisionName?.toLowerCase() ?? '',
  ];
  return haystacks.some((field) => field.includes(normalizedQuery));
}

export function memberMatchesCategory(member: Member, category: FilterCategory): boolean {
  if (category === 'all') return true;
  if (category === 'exec_sekben') {
    return member.section === 'executive' || member.section === 'sekben';
  }
  if (category === 'departments') {
    return member.section === 'departments';
  }
  return member.section === 'bureaus';
}

export function searchAndFilterMembers(
  query: string,
  category: FilterCategory = 'all',
  members: Member[] = ALL_MEMBERS
): Member[] {
  const normalized = normalizeQuery(query);
  return members.filter(
    (member) =>
      memberMatchesCategory(member, category) && memberMatchesQuery(member, normalized)
  );
}

export function getUnitMembers(unit: CabinetUnit): Member[] {
  const list: Member[] = [unit.head];
  for (const division of unit.divisions) {
    list.push(...division.kadiv, ...division.wakadiv);
  }
  return list;
}

export function filterUnitByQuery(unit: CabinetUnit, query: string): CabinetUnit | null {
  const normalized = normalizeQuery(query);
  if (!normalized) return unit;

  const unitMatches = unit.name.toLowerCase().includes(normalized);
  if (unitMatches) return unit;

  const headMatches = memberMatchesQuery(unit.head, normalized);
  const filteredDivisions = unit.divisions
    .map((division) => {
      const divMatches = division.name.toLowerCase().includes(normalized);
      if (divMatches) return division;
      const kadiv = division.kadiv.filter((m) => memberMatchesQuery(m, normalized));
      const wakadiv = division.wakadiv.filter((m) => memberMatchesQuery(m, normalized));
      if (kadiv.length === 0 && wakadiv.length === 0) return null;
      return {
        ...division,
        kadiv,
        wakadiv,
      };
    })
    .filter((d): d is NonNullable<typeof d> => d !== null);

  if (!headMatches && filteredDivisions.length === 0) {
    return null;
  }

  return {
    ...unit,
    divisions: filteredDivisions,
  };
}

export interface LineupStats {
  totalMembers: number;
  executiveCount: number;
  sekbenCount: number;
  departmentsMemberCount: number;
  bureausMemberCount: number;
  departmentCount: number;
  bureauCount: number;
  divisionCount: number;
}

export function getLineupStats(): LineupStats {
  const departmentsMemberCount = DEPARTMENT_UNITS.reduce(
    (acc, unit) => acc + getUnitMembers(unit).length,
    0
  );
  const bureausMemberCount = BUREAU_UNITS.reduce(
    (acc, unit) => acc + getUnitMembers(unit).length,
    0
  );
  const divisionCount =
    DEPARTMENT_UNITS.reduce((acc, u) => acc + u.divisions.length, 0) +
    BUREAU_UNITS.reduce((acc, u) => acc + u.divisions.length, 0);

  return {
    totalMembers: ALL_MEMBERS.length,
    executiveCount: EXECUTIVE_MEMBERS.length,
    sekbenCount: SEKBEN_MEMBERS.length,
    departmentsMemberCount,
    bureausMemberCount,
    departmentCount: DEPARTMENT_UNITS.length,
    bureauCount: BUREAU_UNITS.length,
    divisionCount,
  };
}

export function formatIndex(index: number): string {
  return index.toString().padStart(2, '0');
}

export function createInitialAccordionState(): Record<string, boolean> {
  const state: Record<string, boolean> = {
    'pimpinan-umum': false,
    sekben: false,
  };
  for (const unit of [...DEPARTMENT_UNITS, ...BUREAU_UNITS]) {
    state[unit.id] = false;
  }
  return state;
}

export function toggleAccordionUnit(
  state: Record<string, boolean>,
  unitId: string
): Record<string, boolean> {
  return {
    ...state,
    [unitId]: !state[unitId],
  };
}

export function expandUnitForMember(
  state: Record<string, boolean>,
  member: Pick<Member, 'unitId'>
): Record<string, boolean> {
  if (!member.unitId) return state;
  return {
    ...state,
    [member.unitId]: true,
  };
}
