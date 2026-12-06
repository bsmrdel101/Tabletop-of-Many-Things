import { areClassLevelsComplete, getTotalClassLevels } from '@/rulesets/dnd/scripts/characterModificationProcess';
import { describe, expect, test } from 'vitest';


describe('class levels', () => {
  test('totals levels across classes', () => {
    expect(getTotalClassLevels([{ lvl: 2 }, { lvl: 3 }])).toBe(5);
  });

  test('checks whether class levels match the character level', () => {
    expect(areClassLevelsComplete(5, [{ lvl: 2 }, { lvl: 3 }])).toBe(true);
    expect(areClassLevelsComplete(5, [{ lvl: 2 }])).toBe(false);
    expect(areClassLevelsComplete(5, [{ lvl: 3 }, { lvl: 3 }])).toBe(false);
  });
});
