import Button from "@/components/library/Button";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import { useAtom } from "jotai";
import AvgHitPoints from "./AvgHitPoints";
import { getAbilityScoreMod } from "@/rulesets/dnd/scripts/utils";
import { useEffect } from "react";
import RollHitPoints from "./RollHitPoints";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => void
}


export default function HitPointsStep({ character, updateCharacter }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const constitution = getAbilityScoreMod(character.abilityScores.find((a) => a.name === 'Constitution')?.value ?? 0);
  
  const maxHp = character.classes.reduce((total, characterClass, i) => {
    const isPrimaryClass = i === 0;
    const levels = characterClass.lvl - (isPrimaryClass ? 1 : 0);
    const baseHp = isPrimaryClass ? characterClass.hitDice + constitution : 0;
    const rolls = process.hpRolls[characterClass.classId] ?? [];

    const hp = process.hitPointMethod === 'average'
      ? Math.max(Math.round((characterClass.hitDice / 2) + 0.5) + constitution, 1) * levels
      : rolls.slice(0, levels).reduce((sum, roll) => sum + Math.max(roll + constitution, 1), 0);

    return total + baseHp + hp;
  }, 0);

  useEffect(() => {
    if (!process.hitPointMethod) return;

    updateCharacter((prev) => ({ ...prev, maxHp }));
  }, [process.hitPointMethod, maxHp]);


  return (
    <div className="hit-points-step">
      <div className="hit-points-step__top-buttons">
        <Button
          variants={['dark']}
          className={process.hitPointMethod === 'average' ? 'hit-points-step--active-btn' : ''}
          onClick={() => setProcess({ ...process, hitPointMethod: 'average' })}
        >
          Take Average
        </Button>

        <Button
          variants={['dark']}
          className={process.hitPointMethod === 'roll' ? 'hit-points-step--active-btn' : ''}
          onClick={() => setProcess({ ...process, hitPointMethod: 'roll' })}
        >
          Roll
        </Button>
      </div>

      { process.hitPointMethod === 'average' && <h2 className="hit-points-step__total">Max HP: { maxHp }</h2> }

      {process.hitPointMethod === 'average' &&
        character.classes.map((characterClass, i) => (
          <AvgHitPoints
            key={characterClass.classId}
            characterClass={characterClass}
            constitution={constitution}
            isPrimaryClass={i === 0}
            isMulticlass={character.classes.length > 1}
          />
        ))
      }

      {process.hitPointMethod === 'roll' &&        
        character.classes.map((characterClass, i) => (
          <RollHitPoints
            key={characterClass.classId}
            characterClass={characterClass}
            constitution={constitution}
            isPrimaryClass={i === 0}
            isMulticlass={character.classes.length > 1}
          />
        ))
      }
    </div>
  );
}

export const isHitPointsComplete = (character: CharacterDraft_5e): boolean => {
  return character.maxHp > 0;
};
