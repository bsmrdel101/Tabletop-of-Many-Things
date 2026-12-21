type Character_2024 = {
  id: number
  pubId: string
  kind: 'character'
  ruleset: Ruleset
  user: User
  img: string
  name: string
  lvl: number
  xp: number
  acOverride: number
  ac: number
  maxHpOverride: number
  maxHp: number
  hp: number
  tempHp: number
  bardicInsp: BardicInsp_dnd | null
  insp: boolean
  abilityScores: AbilityScore_dnd[]
  race: PlayerRace_2024
  subrace: PlayerSubrace_2024 | null
  classes: PlayerClass_2024[]
  background: PlayerBackground_2024
  feats: Feat_2024[]
  traits: Trait_dnd[]
  features: Feature_2024[]
  classSpecificValues: Object
  hitDice: Dice_dnd[]
  usedHitDice: Dice_dnd[]
  speeds: Speed_dnd[]
  senses: NameValue[]
  proficiencies: Prof_dnd
  skills: PlayerSkill_dnd[]
  resistances: string[]
  vulnerabilities: string[]
  condImmunities: string[]
  dmgImmunities: string[]
  languages: string[]
  currency: Cost_dnd[]
  spellcasting: Spellcasting_dnd | null
  alignment: string | null
  gender: string | null
  eyes: string | null
  size: string | null
  height: string | null
  faith: string | null
  hair: string | null
  skin: string | null
  age: number | null
  weight: number | null
  appearance: string | null
  organizations: string | null
  allies: string | null
  enemies: string | null
  backstory: string | null
  other: string | null
  personality_traits: string[]
  ideals: string[]
  bonds: string[]
  flaws: string[]
  targets: Token_dnd[]
  statuses: Status_dnd[]
};

type Class_2024 = {
  id: number
  playerClassId: number
  gameId: number | null
  name: string
  lvl: number
  hitDice: number
  proficiencies: Prof_dnd[]
  profChoices: ProfChoice_dnd[]
  saves: Skill_dnd[]
  startingItems: Item_2024[]
  startingItemChoices: Item_2024[]
  levels: Level_2024[]
  multiClassing: any[]
  subclasses: Subclass_2024[]
  features: NameDesc[]
};

type PlayerClass_2024 = {
  id: number
  classId: number
  name: string
  lvl: number
  hitDice: number
  subclass: Subclass_2024 | null
};

type Subclass_2024 = {
  id: number
  name: string
  subclassFlavor: string | null
  desc: string | null
  levels: Level_2024[]
  spells: Spell_dnd[]
  class: { id: number, name: string }
  features: NameDesc[]
};

type PlayerSubclass_2024 = {
  id: number
  name: string
};

type Background_2024 = {
  id: number
  gameId: number | null
  name: string
  desc: string | null
  proficiencies: string | null
  languages: string[]
  equipment: Item_2024[]
  features: NameDesc[]
  personalityTraits: string | null
  ideals: string | null
  bonds: string | null
  flaws: string | null
};

type PlayerBackground_2024 = {
  id: number
  name: string
};

type Feat_2024 = {
  id: number
  name: string
  source: Source
  description: string | null
  prerequisites: Prerequisites_dnd | null
  abilityIncrease: { abilityScore: AbilityScore_dnd, amount: number } | null
  features: Feature_2024[]
  actions: Action_dnd[]
};

type Feature_2024 = {
  id: number
  name: string
  description: string | null
  lvl: number
  class: string
  subclass: string
};

type Level_2024 = {
  lvl: number
  spellcasting: Spellcasting_dnd | null
  classSpecific: Object
  features: Feature_2024[]
};
