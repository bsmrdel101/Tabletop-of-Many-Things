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
