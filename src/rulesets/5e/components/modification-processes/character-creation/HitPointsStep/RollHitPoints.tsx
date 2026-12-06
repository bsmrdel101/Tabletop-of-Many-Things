import { createDice, formatDice } from "@/rulesets/dnd/scripts/utils"

interface Props {
  characterClass: PlayerClass_5e
  constitution: number
  isPrimaryClass: boolean
  isMulticlass: boolean
}


export default function RollHitPoints({ characterClass, constitution, isPrimaryClass, isMulticlass }: Props) {
  const baseHp = isPrimaryClass ? characterClass.hitDice + constitution : 0;
  const levels = characterClass.lvl - (isPrimaryClass ? 1 : 0);
  const dice = createDice(levels, characterClass.hitDice);


  return (
    <>
      <p style={{ margin: '0.8rem 0 0' }}>
        <strong>{ characterClass.name } { (isPrimaryClass && isMulticlass) && '(primary)' }</strong>
      </p>
      
      <div className="hit-points-step__display">
        {isPrimaryClass &&
          <>
            <div className="hit-points-step__value">
              <span><em>hp</em></span>
              <p><strong>{ baseHp }</strong></p>
            </div>

            <p className="hit-points-step__value--operator">
              <strong>+</strong>
            </p>
          </>
        }

        <div className="hit-points-step__value">
          <span><em>hit dice</em></span>
          <p><strong>{ formatDice(dice) }</strong></p>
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
      </div>
    </>
  );
}
