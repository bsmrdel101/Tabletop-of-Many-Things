interface CharacterCreationProcess_5e {
  focusedClass: Class_5e | null
  itemPage: 'gear' | 'gold' | null
  selectedChoices: Dispatch<SetStateAction<Record<number, SelectedItemChoice_dnd>>>
  abilityScoreMethod: 'point-buy' | 'standard-array' | 'manual' | null
  pointBuy: { points: number, abilities: AbilityScore_dnd[] }
  standardArray: { options: number[], abilities: AbilityScore_dnd[], assignments: Record<string, number> }
  manual: { abilities: AbilityScore_dnd[] }
  hitPointMethod: 'average' | 'roll' | null
  hpRolls: Record<number, number[]>
}

type CharacterDraft_5e = {
  img: string
  name: string
  ruleset: Ruleset | null
  lvl: number
  xp: number
  maxHp: number
  abilityScores: AbilityScore_dnd[]
  race: Race_5e | null
  subrace: Subrace_5e | null
  classes: PlayerClass_5e[]
  background: Background_5e | null
  feats: Feat_5e[]
  traits: Trait_dnd[]
  features: Feature_5e[]
  classSpecificValues: Object
  currentHitDice: Dice_dnd[]
  speeds: Speed_dnd[]
  senses: NameValue[]
  proficiencies: ProfDraft_dnd
  skills: ProfSelectionDraft_dnd[]
  items: ItemSelection_dnd[]
  resistances: string[]
  vulnerabilities: string[]
  condImmunities: string[]
  dmgImmunities: string[]
  languages: string[]
  currency: Cost_dnd[]
  spellcasting: Spellcasting_dnd | null
  settings: CharacterDraftSettings_5e
};

type CharacterDraftSettings_5e = {
  useCoinWeight: boolean
  useXp: boolean
  trackNormalArrows: boolean
  manualAbilityEntry: boolean
  buyStartingEquipment: boolean
  tashasRaceRules: boolean
};

type Class_5e = {
  id: number
  img: string | null
  name: string
  description: string | null
  source: Source
  hitDice: number
  proficiencies: Prof_dnd
  profChoices: ProfChoice_dnd[]
  saves: string[]
  startingItems: ItemSelection_dnd[]
  startingItemChoices: ItemChoices_dnd[]
  levels: Level_5e[]
  multiClassing: MultiClassing_dnd
  subclasses: Subclass_5e[]
};

type PlayerClass_5e = {
  id: number
  classId: number
  name: string
  lvl: number
  hitDice: number
  subclass: Subclass_5e | null
};

type Subclass_5e = {
  id: number
  name: string
  source: Source
  subclassFlavor: string | null
  description: string | null
  levels: Level_5e[]
  spells: Spell_dnd[]
  class: { id: number, name: string }
  features: NameDesc[]
};

type PlayerSubclass_5e = {
  id: number
  name: string
};

type Race_5e = {
  id: number
  name: string
  source: Source
  description: string | null
  abilityBonuses: NameValue[]
  age: string | null
  size: string | null
  sizeDesc: string | null
  alignment: string | null
  languages: string[]
  languageDesc: string | null
  speeds: Speed_dnd[]
  senses: NameValue[]
  traits: Trait_dnd[]
  subraces: Subrace_5e[]
};

type PlayerRace_5e = {
  id: number
  name: string
  subraces: Subrace_5e | null
};

type Subrace_5e = {
  id: number
  raceId: number
  name: string
  source: Source
  description: string | null
  abilityBonuses: NameValue[]
  startingProficiencies: Prof_dnd[]
  languages: string[]
  languageDesc: string | null
  speeds: Speed_dnd[]
  senses: NameValue[]
  traits: Trait_dnd[]
  spells: Spell_dnd[]
};

type PlayerSubrace_5e = {
  id: number
  name: string
};

type Background_5e = {
  id: number
  name: string
  source: Source
  description: string | null
  proficiencies: Prof_dnd[]
  profChoices: ProfChoice_dnd[]
  skills: Skill_dnd[]
  languageOptionsCount: number
  startingItems: ItemSelection_dnd[]
  startingItemChoices: ItemChoices_dnd[]
  features: NameDesc[]
  personalityTraits: { amount: number, options: string[] }[]
  ideals: { amount: number, options: { desc: string, alignments: string[] }[] }[]
  bonds: { amount: number, options: string[] }[]
  flaws: { amount: number, options: string[] }[]
  startingGold: number
};

type PlayerBackground_5e = {
  id: number
  name: string
};

type Feat_5e = {
  id: number
  name: string
  source: Source
  description: string | null
  prerequisites: Prerequisites_dnd | null
  abilityIncrease: { abilityScore: AbilityScore_dnd, amount: number } | null
  features: Feature_5e[]
  actions: Action_dnd[]
};

type Feature_5e = {
  id: number
  name: string
  description: string | null
  lvl: number
  class: string
  subclass: string
};

type Level_5e = {
  lvl: number
  spellcasting: Spellcasting_dnd | null
  classSpecific: Object
  features: Feature_5e[]
};

type Item_5e = {
  id: number
  name: string
  source: Source
  description: string | null
  type: EquipmentCategory_dnd
  rarity: Rarity_dnd
  cost: Cost_dnd | null
  lbs: number
  properties: string[]
  armor: {
    armorType: ArmorType_dnd | null
    stealthDisadvantage: boolean
    strMinimum: number | null
    ac: { base: number, dexBonus: boolean, maxBonus: number } | null
  } | null
  weapon: {
    weaponType: WeaponType_dnd | null
    weaponRange: 'Melee' | 'Ranged' | null
    dmg: Damage_dnd | null
    twoHandedDmg: Damage_dnd | null
    range: Range_dnd | null
  } | null
};
