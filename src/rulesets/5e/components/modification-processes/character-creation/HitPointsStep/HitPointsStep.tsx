import Button from "@/components/library/Button";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import { useAtom } from "jotai";
import AvgHitPoints from "./AvgHitPoints";
import { getAbilityScoreMod } from "@/rulesets/dnd/scripts/utils";
import { useEffect, useState } from "react";
import RollHitPoints from "./RollHitPoints";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => void
}


export default function HitPointsStep({ character, updateCharacter }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const [selectedMethod, setSelectedMethod] = useState<'average' | 'roll' | null>(null);
  const constitution = getAbilityScoreMod(character.abilityScores.find((a) => a.name === 'Constitution')?.value ?? 0);
  
  const maxHp = character.classes.reduce((total, characterClass, i) => {
    const isPrimaryClass = i === 0;
    const levels = characterClass.lvl - (isPrimaryClass ? 1 : 0);
    const baseHp = isPrimaryClass ? characterClass.hitDice + constitution : 0;
    const rolls = process.hpRolls[characterClass.classId] ?? [];

    const hp = process.hitPointMethod === 'average'
      ? Math.max(Math.round((characterClass.hitDice / 2) + 0.5) + constitution, 1) * levels
      : process.hitPointMethod === 'roll'
        ? rolls.slice(0, levels).reduce((sum, roll) => sum + Math.max(roll + constitution, 1), 0)
        : 0;

    return total + baseHp + hp;
  }, 0);

  const allHitDiceRolled = character.classes.every((characterClass, i) => {
    const levels = characterClass.lvl - (i === 0 ? 1 : 0);
    return (process.hpRolls[characterClass.classId]?.length ?? 0) >= levels;
  });

  useEffect(() => {
    if (!process.hitPointMethod) return;

    updateCharacter((prev) => ({ ...prev, maxHp }));
  }, [process.hitPointMethod, maxHp]);

  const submitChoice = () => {
    if (!selectedMethod || process.hitPointMethod) return;
    setProcess({ ...process, hitPointMethod: selectedMethod, hpRolls: {} });
  };


  return (
    <div className="hit-points-step">
      {!process.hitPointMethod &&
        <>
          <div className="hit-points-step__top-buttons">
            <Button
              variants={['dark']}
              className={selectedMethod === 'average' ? 'hit-points-step--active-btn' : ''}
              onClick={() => setSelectedMethod('average')}
            >
              Take Average
            </Button>

            <Button
              variants={['dark']}
              className={selectedMethod === 'roll' ? 'hit-points-step--active-btn' : ''}
              onClick={() => setSelectedMethod('roll')}
            >
              Roll
            </Button>
          </div>

          {selectedMethod &&
            <div className="hit-points-step__submit-choice">
              <Button variants={['dark']} onClick={submitChoice}>
                Submit Choice
              </Button>
            </div>
          }
        </>
      }

      {process.hitPointMethod === 'average' && <h2 className="hit-points-step__total">Max HP: { maxHp }</h2>}
      {process.hitPointMethod === 'roll' && allHitDiceRolled &&
        <h2 className="hit-points-step__total">Max HP: { maxHp }</h2>
      }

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
            rolls={process.hpRolls[characterClass.classId] ?? []}
            onRoll={(rolls) => setProcess({
              ...process,
              hpRolls: { ...process.hpRolls, [characterClass.classId]: rolls }
            })}
          />
        ))
      }
    </div>
  );
}

export const isHitPointsComplete = (character: CharacterDraft_5e, process: CharacterCreationProcess_5e): boolean => {
  if (character.lvl === 1) return true;
  if (process.hitPointMethod === 'average') return character.maxHp > 0;
  if (process.hitPointMethod !== 'roll' || character.classes.reduce((acc, c) => acc + c.lvl, 0) < character.lvl) return false;

  return character.classes.every((characterClass, i) => {
    const levels = characterClass.lvl - (i === 0 ? 1 : 0);
    return (process.hpRolls[characterClass.classId]?.length ?? 0) >= levels;
  });
};
