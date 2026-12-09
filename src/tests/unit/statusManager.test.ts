import { statusManager } from '@/rulesets/dnd/scripts/statusManager';
import { describe, expect, test } from 'vitest';


const createEntity = (statuses: Status_dnd[]): Entity_dnd => ({ statuses }) as Entity_dnd;

describe('getModifier', () => {
  test('returns zero when the entity has no statuses', () => {
    expect(statusManager.getModifier(createEntity([]), 'maxHp')).toBe(0);
  });

  test('sums matching effects across statuses', () => {
    const entity = createEntity([
      {
        id: 1,
        level: null,
        source: { id: 1, name: 'Test', type: 'test' },
        duration: { type: 'permanent', remaining: null },
        effects: [
          { stat: 'maxHp', modifier: 5 },
          { stat: 'ac', modifier: 2 }
        ]
      },
      {
        id: 2,
        level: null,
        source: { id: 2, name: 'Test', type: 'test' },
        duration: { type: 'permanent', remaining: null },
        effects: [{ stat: 'maxHp', modifier: -3 }]
      }
    ]);

    expect(statusManager.getModifier(entity, 'maxHp')).toBe(2);
  });

  test('returns zero when no effects match', () => {
    const entity = createEntity([
      {
        id: 1,
        level: null,
        source: { id: 1, name: 'Test', type: 'test' },
        duration: { type: 'permanent', remaining: null },
        effects: [{ stat: 'ac', modifier: 2 }]
      }
    ]);

    expect(statusManager.getModifier(entity, 'maxHp')).toBe(0);
  });
});
