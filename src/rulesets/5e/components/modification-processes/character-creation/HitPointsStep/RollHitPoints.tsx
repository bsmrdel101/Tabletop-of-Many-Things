import { createDice, formatDice } from "@/rulesets/dnd/scripts/utils";
import { rollDice } from "@/rulesets/dnd/scripts/gameplayMechanics";
import Button from "@/components/library/Button";

interface Props {
  characterClass: PlayerClass_5e
  constitution: number
  isPrimaryClass: boolean
  isMulticlass: boolean
  rolls: number[]
  onRoll: (rolls: number[]) => void
}


export default function RollHitPoints({ characterClass, constitution, isPrimaryClass, isMulticlass, rolls, onRoll }: Props) {
  const baseHp = isPrimaryClass ? characterClass.hitDice + constitution : 0;
  const levels = characterClass.lvl - (isPrimaryClass ? 1 : 0);
  const dice = createDice(levels, characterClass.hitDice);
  const displayedRolls = rolls.slice(0, levels);
  const total = baseHp + displayedRolls.reduce((sum, roll) => sum + roll, 0) + (constitution * levels);

  const rollHitPoints = () => {
    const result = rollDice([dice]);
    onRoll(result.diceGroups[0].rolls.map((die) => die.rolled));
  };


  return (
    <>
      <p style={{ margin: '0.8rem 0 0' }}>
        <strong>{ characterClass.name } { (isPrimaryClass && isMulticlass) && '(primary)' }</strong>
      </p>
      
      <div className="hit-points-step__display">
        {isPrimaryClass &&
          <div className="hit-points-step__value">
            <span><em>hp</em></span>
            <p><strong>{ baseHp }</strong></p>
          </div>
        }

        {levels > 0 &&
          <>
            {isPrimaryClass &&
              <p className="hit-points-step__value--operator">
                <strong>+</strong>
              </p>
            }

            <div className="hit-points-step__value">
              <span><em>{ displayedRolls.length > 0 ? 'rolled' : 'hit dice' }</em></span>
              <p><strong>{ displayedRolls.length > 0 ? displayedRolls.join('+') : formatDice(dice) }</strong></p>
            </div>

            <p className="hit-points-step__value--operator">
              <strong>+</strong>
            </p>

            <div className="hit-points-step__value">
              <span><em>con</em></span>
              <p><strong>{'('}{ constitution }</strong></p>
            </div>

            <p className="hit-points-step__value--operator" style={{ marginBottom: '-0.26rem' }}>
              <strong>*</strong>
            </p>

            <div className="hit-points-step__value">
              <span><em>lvls</em></span>
              <p><strong>{ levels }{')'}</strong></p>
            </div>

            {(isMulticlass && displayedRolls.length > 0) &&
              <p className="hit-points-step__value--operator">
                <strong>= { total }</strong>
              </p>
            }
          </>
        }
      </div>

      {levels > 0 && rolls.length < levels &&
        <div className="hit-points-step__roll-button">
          <Button variants={['dark']} onClick={rollHitPoints}>
            Roll Hit Points
          </Button>
        </div>
      }
    </>
  );
}
