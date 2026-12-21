const defaultSettingsDnd: GameSettings = {
  dnd: {
    useCoinWeight: false,
    useXp: false,
    trackNormalArrows: true,
    manualAbilityEntry: true,
    buyStartingEquipment: true,
    tashasRaceRules: false
  }
};

const defaultSettings5e: GameSettings = {
  ...defaultSettingsDnd
};

const defaultSettings2024: GameSettings = {
  ...defaultSettingsDnd
};

export const getDefaultGameSettings = (ruleset: Ruleset): GameSettings => {
  switch (ruleset) {
    case '5e':
      return defaultSettings5e;
    case '2024':
      return defaultSettings2024;
    default:
      return defaultSettingsDnd;
  }
};
