interface ClassLevel {
  lvl: number
}

export const getTotalClassLevels = (classes: ClassLevel[]): number => {
  return classes.reduce((total, characterClass) => total + characterClass.lvl, 0);
};

export const areClassLevelsComplete = (characterLevel: number, classes: ClassLevel[]): boolean => {
  return getTotalClassLevels(classes) === characterLevel;
};


const abilityNames = [
  'Strength',
  'Dexterity',
  'Constitution',
  'Intelligence',
  'Wisdom',
  'Charisma'
];

export const defaultAbilityScoreValue = 8;

export const createDefaultAbilityScores = (): AbilityScore_dnd[] => (
  abilityNames.map((name) => ({ name, value: defaultAbilityScoreValue, prof: false } as AbilityScore_dnd))
);
