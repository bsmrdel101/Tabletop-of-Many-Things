import { useAtom } from "jotai";
import { useQuery } from "@tanstack/react-query";
import { ModificationStep } from "@/components/ModificationProcess";
import SetupStep, { isSetupComplete } from "@/rulesets/5e/components/modification-processes/character-creation/SetupStep";
import ClassesStep, { isClassesComplete } from "@/rulesets/5e/components/modification-processes/character-creation/ClassesStep";
import RaceStep, { isRaceComplete } from "@/rulesets/5e/components/modification-processes/character-creation/RaceStep";
import BackgroundStep, { isBackgroundComplete } from "@/rulesets/5e/components/modification-processes/character-creation/BackgroundStep";
import AbilityScoresStep, { isAbilityScoresComplete } from "@/rulesets/5e/components/modification-processes/character-creation/AbilityScoresStep/AbilityScoresStep";
import FeaturesStep, { isFeaturesComplete } from "@/rulesets/5e/components/modification-processes/character-creation/FeaturesStep";
import ClassOptionsStep, { isClassOptionsComplete } from "@/rulesets/5e/components/modification-processes/character-creation/ClassOptionsStep/ClassOptionsStep";
import { useCharacterDraft } from "@/rulesets/5e/hooks/useCharacterDraft";
import { createDefaultAbilityScores } from "@/rulesets/dnd/scripts/characterModificationProcess";
import { gameAtom } from "@/scripts/atoms/state";
import { getClasses } from "@/rulesets/5e/services/classesService";
import { getRaces } from "@/rulesets/5e/services/racesService";
import { getBackgrounds } from "@/rulesets/5e/services/backgroundsService";
import { characterCreationProcess5eAtom } from "../scripts/atoms/state";
import HitPointsStep, { isHitPointsComplete } from "../components/modification-processes/character-creation/HitPointsStep/HitPointsStep";
import { addCharacter } from "@/rulesets/dnd/services/charactersService";
import { getSkills } from "@/rulesets/dnd/services/skillsService";
import { getAbilityScoreMod } from "@/rulesets/dnd/scripts/utils";

interface Props {
  setShowCharacterCreation: (value: boolean) => void
  refetch: () => void
}


export default function useCharacterCreationProcess5e({ setShowCharacterCreation, refetch }: Props) {
  const [game] = useAtom<Game | null>(gameAtom);
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const { character, updateCharacter, resetCharacter } = useCharacterDraft();

  const { data: classes = [] } = useQuery<Class_5e[]>({
    queryKey: ['classes', game],
    queryFn: () => getClasses({ gameId: game?.pubId ?? null, worldId: game?.worldId ?? null })
  });

  const { data: races = [] } = useQuery<Race_5e[]>({
    queryKey: ['races', game],
    queryFn: async () => getRaces({
      gameId: game?.pubId ?? null,
      worldId: game?.worldId ?? null
    })
  });

  const { data: backgrounds = [] } = useQuery<Background_5e[]>({
    queryKey: ['backgrounds', game],
    queryFn: async () => getBackgrounds({
      gameId: game?.pubId ?? null,
      worldId: game?.worldId ?? null
    })
  });

  const changesRequired = {
    setup: !isSetupComplete(character),
    classes: !isClassesComplete(character),
    race: !isRaceComplete(character),
    background: !isBackgroundComplete(character),
    classOptions: !isClassOptionsComplete(character, classes, process),
    abilityScore: !isAbilityScoresComplete(character),
    hitPoints: !isHitPointsComplete(character, process),
    features: !isFeaturesComplete(character)
  };

  const steps: ModificationStep[] = [
    {
      name: 'Setup',
      content: <SetupStep character={character} updateCharacter={updateCharacter} />,
      changesRequired: changesRequired.setup
    },
    {
      name: 'Classes',
      content: <ClassesStep character={character} updateCharacter={updateCharacter} classes={classes} />,
      changesRequired: changesRequired.classes
    },
    {
      name: 'Race',
      content: <RaceStep character={character} updateCharacter={updateCharacter} races={races} />,
      changesRequired: changesRequired.race
    },
    {
      name: 'Background',
      content: <BackgroundStep character={character} updateCharacter={updateCharacter} backgrounds={backgrounds} />,
      changesRequired: changesRequired.background
    },
    {
      name: 'Class Options',
      content: <ClassOptionsStep character={character} updateCharacter={updateCharacter} />,
      changesRequired: changesRequired.classOptions,
      disabled: character.classes.length === 0
    },
    {
      name: 'Ability Scores',
      title: 'Ability Scores',
      content: <AbilityScoresStep character={character} updateCharacter={updateCharacter} />,
      changesRequired: changesRequired.abilityScore
    },
    {
      name: 'Hit Points',
      title: 'Hit Points',
      content: <HitPointsStep character={character} updateCharacter={updateCharacter} />,
      changesRequired: changesRequired.hitPoints,
      hidden: character.lvl <= 1 || character.classes.reduce((acc, c) => acc + c.lvl, 0) < character.lvl
    },
    {
      name: 'Features',
      content: <FeaturesStep character={character} updateCharacter={updateCharacter} />,
      changesRequired: changesRequired.features,
      disabled: character.classes.length === 0
    }
  ];

  const onClose = async () => {
    setProcess({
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
    setShowCharacterCreation(false);
    resetCharacter();
    refetch();
  };

  const onFinish = async () => {
    if (!character.race || !character.background) return;

    const proficiencies: Prof_dnd = Object.fromEntries(
      Object.entries(character.proficiencies).map(([category, values]) => [
        category,
        values.map(value => value.name)
      ])
    ) as Prof_dnd;

    const skillsRes = await getSkills({ gameId: game?.pubId ?? null, worldId: game?.worldId ?? null });
    const skills: PlayerSkill_dnd[] = skillsRes
      .map((skill) => {
        if (character.skills.some((s) => s.name === skill.name)) {
          return { ...skill, skillId: skill.id, proficient: true, mod: 0 };
        }
        return { ...skill, skillId: skill.id, mod: 0, proficient: false };
      });

    const items = character.items.filter((item) => item.itemId);

    const constitution = getAbilityScoreMod(character.abilityScores.find((a) => a.name === 'Constitution')?.value ?? 0);
    const maxHp = character.maxHp > 0 ? character.maxHp : character.classes[0].hitDice + constitution;

    const newCharacter = {
      assetId: 1,
      ruleset: '5e' as Ruleset,
      name: character.name,
      maxHp,
      abilityScores: character.abilityScores,
      raceId: character.race.id,
      subraceId: character.subrace?.id ?? null,
      classes: character.classes,
      backgroundId: character.background.id,
      feats: character.feats,
      traits: character.traits,
      features: character.features,
      classSpecificValues: character.classSpecificValues,
      speeds: character.speeds,
      senses: character.senses,
      proficiencies,
      skills,
      items,
      resistances: character.resistances,
      vulnerabilities: character.vulnerabilities,
      condImmunities: character.condImmunities,
      dmgImmunities: character.dmgImmunities,
      languages: character.languages,
      currency: character.currency,
      spellSlots: character.spellcasting?.spellSlots ?? null,
      pactSlots: character.spellcasting?.pactSlots ?? null
    };

    await addCharacter(newCharacter);
    await onClose();
  };


  return { steps, onClose, onFinish };
}
