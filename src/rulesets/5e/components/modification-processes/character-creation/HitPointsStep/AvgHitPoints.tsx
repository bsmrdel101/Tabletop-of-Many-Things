interface Props {
  characterClass: PlayerClass_5e
  constitution: number
  isPrimaryClass: boolean
  isMulticlass: boolean
}


export default function AvgHitPoints({ characterClass, constitution, isPrimaryClass, isMulticlass }: Props) {
  const avg = Math.round((characterClass.hitDice / 2) + 0.5);
  const baseHp = isPrimaryClass ? characterClass.hitDice + constitution : 0;
  const levels = characterClass.lvl - (isPrimaryClass ? 1 : 0);
  const total = baseHp + (Math.max(avg + constitution, 1) * levels);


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
              <span><em>avg</em></span>
              <p><strong>{'('}{ avg }</strong></p>
            </div>

            <p className="hit-points-step__value--operator">
              <strong>+</strong>
            </p>

            <div className="hit-points-step__value">
              <span><em>con</em></span>
              <p><strong>{ constitution }{')'}</strong></p>
            </div>

            <p className="hit-points-step__value--operator" style={{ marginBottom: '-0.26rem' }}>
              <strong>*</strong>
            </p>

            <div className="hit-points-step__value">
              <span><em>lvls</em></span>
              <p><strong>{ levels }</strong></p>
            </div>

            <p className="hit-points-step__value--operator">
              <strong>= { total }</strong>
            </p>
          </>
        }
      </div>
    </>
  );
}
