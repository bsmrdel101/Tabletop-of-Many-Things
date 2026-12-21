import { numPrefix } from "@/scripts/tools/utils";


export const formatCharacterCardClasses = (classes: { name: string, lvl: number, subclass: string | null }[]): string => {
  return classes.map((c) => {
    const lvl = classes.length > 1 ? `lvl ${c.lvl}` : '';
    return `${c.subclass ?? ''} ${c.name} ${lvl}`.trim();
  }).join(' / ');
};

export const formatCharacterClasses = (classes: PlayerClass_5e[] | PlayerClass_2024[]): string => {
  return classes.map((c) => {
    return `${c.subclass?.name ?? ''} ${c.name} lvl ${c.lvl}`.trim();
  }).join(' / ');
};

export const formatCostDnd = (cost: Cost_dnd | null): string => {
  if (!cost) return '';
  return `${cost.amount} ${cost.type}`;
};

export const formatDice = (dice: Dice_dnd) => {
  const mod = dice.mod ? numPrefix(dice.mod) : '';
  return `${dice.amount}d${dice.type}${mod}`;
};

export const createDice = (amount: number, type: number, mod = 0): Dice_dnd => {
  return { amount, type, mod };
};

export const getHealthColor = (hp: number, maxHp: number) => {
  const healthyColor = 'var(--hp-healthy)';
  const woundedColor = 'var(--hp-wounded)';
  const criticalColor = 'var(--hp-critical)';
  let color = healthyColor;
  
  if (hp <= maxHp * 0.5) {
    color = woundedColor;
  }
  if (hp <= maxHp * 0.25) {
    color = criticalColor;
  }
  return color;
};

export const fullAbilityScoreName = (name: string): string => {
  switch (name) {
    case 'str':
      return 'Strength';
    case 'dex':
      return 'Dexterity';
    case 'con':
      return 'Constitution';
    case 'int':
      return 'Intelligence';
    case 'wis':
      return 'Wisdom';
    case 'char':
      return 'Charisma';
    default:
      return name;
  }
};

export const shortAbilityScoreName = (name: string): string => {
  switch (name) {
    case 'Strength':
      return 'str';
    case 'Dexterity':
      return 'dex';
    case 'Constitution':
      return 'con';
    case 'Intelligence':
      return 'int';
    case 'Wisdom':
      return 'wis';
    case 'Charisma':
      return 'char';
    default:
      return name;
  }
};

export const getAbilityScoreMod = (abilityValue: number): number => {
  return Math.floor((abilityValue - 10) / 2);
};
