interface ClassLevel {
  lvl: number
}

export const getTotalClassLevels = (classes: ClassLevel[]): number => {
  return classes.reduce((total, characterClass) => total + characterClass.lvl, 0);
};

export const areClassLevelsComplete = (characterLevel: number, classes: ClassLevel[]): boolean => {
  return getTotalClassLevels(classes) === characterLevel;
};
