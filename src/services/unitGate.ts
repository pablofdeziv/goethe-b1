import { STATIC_DRILLS } from '../data/drills';
import type { DrillItem, UnitProgress } from '../types';

/** Ejercicios distintos que hay que acertar para dar una unidad por hecha. */
export const UNIT_PASS = 6;

const DRILLS_BY_UNIT = STATIC_DRILLS.reduce<Record<string, DrillItem[]>>((acc, drill) => {
  if (drill.unitId) (acc[drill.unitId] ||= []).push(drill);
  return acc;
}, {});

export const unitDrills = (unitId: string): DrillItem[] => DRILLS_BY_UNIT[unitId] || [];

export const unitTarget = (unitId: string) => Math.min(UNIT_PASS, unitDrills(unitId).length);

export const solvedCount = (progress?: UnitProgress) => progress?.solvedDrills?.length || 0;

export const canCompleteUnit = (unitId: string, progress?: UnitProgress) => solvedCount(progress) >= unitTarget(unitId);
