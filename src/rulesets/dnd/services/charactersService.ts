import { showError } from "@/components/library/Errors";
import api from "@/scripts/config/axios";

interface NewCharacter {
  imgId: number
  ruleset: Ruleset
  name: string
  maxHp: number
  abilityScores: AbilityScore_dnd[]
  raceId: number
  subraceId: number | null
  classes: PlayerClass_5e[] | PlayerClass_2024[]
  backgroundId: number
  feats: Feat_5e[] | Feat_2024[]
  traits: Trait_dnd[]
  features: Feature_5e[]
  classSpecificValues: Object
  speeds: Speed_dnd[]
  senses: NameValue[]
  proficiencies: Prof_dnd
  skills: PlayerSkill_dnd[]
  items: ItemSelection_dnd[]
  resistances: string[]
  vulnerabilities: string[]
  condImmunities: string[]
  dmgImmunities: string[]
  languages: string[]
  currency: Cost_dnd[]
  spellSlots: SpellSlots_dnd | null
  pactSlots: PactSlots_dnd | null
}


const parseCharacter5eData = (character: any) => {
  const ac = character.acOverride ? character.acOverride : 10 + character.acMod;
  return { ...character, ac };
};

// === GET routes === //

export const getCharactersByUser = async (): Promise<CharacterCard_dnd[]> => {
  try {
    const res = await api.get(`/api/v1/dnd/characters`);
    return res.data;
  } catch (error) {
    showError(error);
    return [];
  }
};

export const getCharacterById = async (id: number): Promise<Character_dnd | null> => {
  try {
    const res = await api.get(`/api/v1/dnd/characters/${id}`);
    return parseCharacter5eData(res.data);
  } catch (error) {
    showError(error);
    return null;
  }
};

// === POST routes === //

export const addCharacter = async (character: NewCharacter) => {
  try {
    const res = await api.post(`/api/v1/dnd/characters`, character);
    const id = res.data;
    if (id === 0) throw new Error('Failed to create character');
    
    await addClassesToCharacter(id, character.classes);
    await addSkillsToCharacter(id, character.skills);
    if (character.items.length > 0) await addItemsToCharacter(id, character.items as any[]);
  } catch (error) {
    showError(error);
  }
};

export const addClassesToCharacter = async (characterId: number, classes: PlayerClass_5e[] | PlayerClass_2024[]) => {
  try {
    await api.post(`/api/v1/dnd/characters/classes`, { characterId, classes });
  } catch (error) {
    showError(error);
  }
};

export const addSkillsToCharacter = async (characterId: number, skills: PlayerSkill_dnd[]) => {
  try {
    await api.post(`/api/v1/dnd/characters/skills`, { characterId, skills });
  } catch (error) {
    showError(error);
  }
};

export const addItemsToCharacter = async (characterId: number, items: Item_5e[]) => {
  try {
    await api.post(`/api/v1/dnd/characters/items`, { characterId, items });
  } catch (error) {
    showError(error);
  }
};

// === PATCH routes === //

export const editCharacterHealth = async (id: number, hp: number, tempHp: number) => {
  try {
    await api.patch(`/api/v1/dnd/characters/health`, { id, hp, tempHp });
  } catch (error) {
    showError(error);
  }
};

export const editCharacterMaxHp = async (id: number, maxHpMod: number, maxHpOverride: number, maxHpDmg: number, maxHp: number) => {
  try {
    await api.patch(`/api/v1/dnd/characters/max-hp`, { id, maxHpMod, maxHpOverride, maxHpDmg, maxHp });
  } catch (error) {
    showError(error);
  }
};

export const editCharacterInspiration = async (id: number, insp: boolean) => {
  try {
    await api.patch(`/api/v1/dnd/characters/insp`, { id, insp });
  } catch (error) {
    showError(error);
  }
};

// === PUT routes === //

export const editCharacter = async (character: Character_dnd) => {
  try {
    await api.put(`/api/v1/dnd/characters`, character);
  } catch (error) {
    showError(error);
  }
};

// === DELETE routes === //

export const deleteCharacter = async (id: number) => {
  try {
    await api.delete(`/api/v1/dnd/characters/${id}`);
  } catch (error) {
    showError(error);
  }
};
