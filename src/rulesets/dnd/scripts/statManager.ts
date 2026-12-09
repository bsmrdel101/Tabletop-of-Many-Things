import { statusManager } from "./statusManager";


export const statManager = {
  getMaxHp: (entity: Entity_dnd): number => {
    const base = 'maxHpOverride' in entity && entity.maxHpOverride
      ? entity.maxHpOverride
      : entity.maxHp;
    const mod = statusManager.getModifier(entity, 'maxHp');
    return base + mod;
  },

  getAbilityScoreValue: (entity: Entity_dnd, ability: AbilityScoreName_dnd): number => {
    const base = entity.abilityScores.find((a) => a.name === ability)?.value ?? 0;
    const mod = statusManager.getModifier(entity, ability);
    return base + mod;
  },

  getAbilityScoreMod: (entity: Entity_dnd, ability: AbilityScoreName_dnd): number => {
    const score = entity.abilityScores.find((a) => a.name === ability)?.value ?? 0;
    const base = Math.floor((score - 10) / 2);
    const mod = statusManager.getModifier(entity, ability);
    return base + mod;
  },

  getInitiative: (entity: Entity_dnd): number => {
    const base = statManager.getAbilityScoreMod(entity, 'Dexterity');
    const mod = statusManager.getModifier(entity, 'initiative');
    return base + mod;
  },

  getArmorClass: (entity: Entity_dnd): number => {
    const base = 10 + statManager.getAbilityScoreMod(entity, 'Dexterity');
    const mod = statusManager.getModifier(entity, 'ac');
    return base + mod;
  }
};
