import { useState } from "react";
import { createDefaultAbilityScores } from "@/rulesets/dnd/scripts/characterModificationProcess";
import { useAtom } from "jotai";
import { gameAtom } from "@/scripts/atoms/state";

const createEmptyCharacter = (game: Game | null): CharacterDraft_5e => ({
  img: '/images/defaults/character.png',
  name: 'Unnamed Character',
  ruleset: null,
  lvl: 1,
  xp: 0,
  maxHp: 0,
  abilityScores: createDefaultAbilityScores(),
  race: null,
  subrace: null,
  classes: [],
  background: null,
  feats: [],
  traits: [],
  features: [],
  classSpecificValues: {},
  currentHitDice: [],
  speeds: [],
  senses: [],
  proficiencies: {
    weapons: [],
    armor: [],
    tools: [],
    instruments: [],
    vehicles: []
  },
  skills: [],
  items: [],
  resistances: [],
  vulnerabilities: [],
  condImmunities: [],
  dmgImmunities: [],
  languages: [],
  currency: [],
  spellcasting: null,
  settings: {
    useCoinWeight: game?.settings.dnd?.useCoinWeight ?? false,
    useXp: game?.settings.dnd?.useXp ?? false,
    trackNormalArrows: game?.settings.dnd?.trackNormalArrows ?? false,
    manualAbilityEntry: game?.settings.dnd?.manualAbilityEntry ?? true,
    buyStartingEquipment: game?.settings.dnd?.buyStartingEquipment ?? true,
    tashasRaceRules: game?.settings.dnd?.tashasRaceRules ?? false
  }
});

export const CharacterDraft5e = {
  addClassLevel(character: CharacterDraft_5e, selectedClass: Class_5e): CharacterDraft_5e {
    const source = selectedClass.name.toLowerCase();

    const existingClass = character.classes.find((c) => c.classId === selectedClass.id);

    const classes = existingClass
      ? character.classes.map((c) =>
          c.classId === selectedClass.id ? { ...c, lvl: c.lvl + 1 } : c
        )
      : [
          ...character.classes,
          {
            classId: selectedClass.id,
            name: selectedClass.name,
            lvl: 1,
            hitDice: selectedClass.hitDice,
            subclass: null
          } as PlayerClass_5e
        ];

    const proficiencies = { ...character.proficiencies };

    (Object.keys(selectedClass.proficiencies) as (keyof ProfDraft_dnd)[]).forEach((type) => {
      proficiencies[type] = [...proficiencies[type]];

      selectedClass.proficiencies[type].forEach((name) => {
        if (!proficiencies[type].some((p) => p.name === name && p.source === source)) {
          proficiencies[type].push({ name, source });
        }
      });
    });

    return { ...character, classes, proficiencies };
  },

  removeClassLevel(character: CharacterDraft_5e, selectedClass: Class_5e): CharacterDraft_5e {
    const existingClass = character.classes.find((c) => c.classId === selectedClass.id);

    if (!existingClass) return character;

    const classes = character.classes
      .map((c) => {
        if (c.classId !== selectedClass.id) return c;
        return { ...c, lvl: c.lvl - 1 };
      })
      .filter((c) => c.lvl > 0);

    if (existingClass.lvl > 1) {
      return { ...character, classes };
    }

    const source = selectedClass.name.toLowerCase();

    const proficiencies = Object.fromEntries(
      Object.entries(character.proficiencies).map(([type, values]) => [
        type,
        values.filter((p) => p.source !== source)
      ])
    ) as ProfDraft_dnd;

    return {
      ...character,
      classes,
      skills: character.skills.filter((skill) => skill.source !== source),
      proficiencies,
      items: character.items.filter((item) => item.source !== source)
    };
  },

  setBackground(character: CharacterDraft_5e, background: Background_5e): CharacterDraft_5e {
    const source = background.name.toLowerCase();

    const skills = background.skills.map((skill) => ({ name: skill.name, source }));
    const updatedCharacterSkills = character.skills.map((skill) => {
      if (!skills.some((s) => skill.name === s.name)) return skill;
      return { ...skill, source };
    });
    const newSkills = skills.filter((skill) => !updatedCharacterSkills.some((s) => s.name === skill.name));

    const proficiencies: ProfDraft_dnd = structuredClone(character.proficiencies);

    background.proficiencies.forEach((backgroundProf) => {
      (Object.keys(backgroundProf) as (keyof Prof_dnd)[]).forEach((type) => {
        const existing = proficiencies[type];

        backgroundProf[type].forEach((name) => {
          if (!existing.some((p) => p.name === name && p.source === source)) {
            existing.push({ name, source });
          }
        });
      });
    });

    return {
      ...character,
      background,
      skills: [...updatedCharacterSkills, ...newSkills],
      items: background.startingItems,
      proficiencies
    };
  },

  setClassStartingItems(character: CharacterDraft_5e, selectedClass: Class_5e, selectedItems: ItemSelection_dnd[]): CharacterDraft_5e {
    const source = selectedClass.name.toLowerCase();

    return {
      ...character,
      items: [
        ...character.items.filter((item) => item.source !== source),
        ...selectedClass.startingItems.map((item) => ({ ...item, source })),
        ...selectedItems.map((item) => ({ ...item, source }))
      ]
    };
  },

  removeClassStartingItems(character: CharacterDraft_5e, selectedClass: Class_5e): CharacterDraft_5e {
    const source = selectedClass.name.toLowerCase();

    return {
      ...character,
      items: character.items.filter((item) => item.source !== source)
    };
  },

  setClassProficiency(
    character: CharacterDraft_5e,
    name: string,
    checked: boolean,
    type: string,
    source: string,
    resolvedType?: 'tools' | 'instruments'
  ): CharacterDraft_5e {
    if (type === 'skills') {
      const skills = checked
        ? character.skills.some((s) => s.name === name && s.source === source)
          ? character.skills
          : [...character.skills, { name, source }]
        : character.skills.filter((s) => !(s.name === name && s.source === source));

      return { ...character, skills };
    }

    const proficiencies = structuredClone(character.proficiencies);
    const proficiencyType = type === 'group' ? resolvedType : type as keyof ProfDraft_dnd;

    if (!proficiencyType) return character;

    if (checked) {
      if (!proficiencies[proficiencyType].some((p) => p.name === name && p.source === source)) {
        proficiencies[proficiencyType].push({ name, source });
      }
    } else {
      proficiencies[proficiencyType] = proficiencies[proficiencyType].filter(
        (p) => !(p.name === name && p.source === source)
      );
    }

    return { ...character, proficiencies };
  }
};


export function useCharacterDraft() {
  const [game] = useAtom<Game | null>(gameAtom);
  const [character, setCharacter] = useState<CharacterDraft_5e>(createEmptyCharacter(game));

  const updateCharacter = (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => {
    setCharacter((prev) => callback(prev));
  };


  return {
    character,
    updateCharacter,
    resetCharacter: () => setCharacter(createEmptyCharacter(game))
  };
}
