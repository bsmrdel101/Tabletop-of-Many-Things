import { atom } from "jotai";
import { createDefaultAbilityScores } from "@/rulesets/dnd/scripts/characterModificationProcess";


export const characterCreationProcess5eAtom = atom<CharacterCreationProcess_5e>({
  focusedClass: null,
  itemPage: 'gear',
  selectedChoices: {},
  abilityScoreMethod: null,
  pointBuy: { points: 27, abilities: createDefaultAbilityScores() },
  standardArray: { options: [15, 14, 13, 12, 10, 8], abilities: createDefaultAbilityScores(), assignments: {} },
  manual: { abilities: createDefaultAbilityScores() },
  hitPointMethod: null,
  hpRolls: [[]]
});
