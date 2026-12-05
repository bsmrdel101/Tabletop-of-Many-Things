import Button from "@/components/library/Button";
import AbilityScore from "@/rulesets/dnd/components/stat-block/AbilityScore";
import { shortAbilityScoreName } from "@/rulesets/dnd/scripts/utils";
import { characterCreationProcess5eAtom } from "@/scripts/atoms/state";
import { useAtom } from "jotai";
import { useEffect } from "react";

interface AbilityBonus {
  source: string
  ability: NameValue
}

interface Props {
  characterAbilities: AbilityScore_dnd[]
  bonuses: AbilityBonus[]
}


export default function PointBuy({ characterAbilities, bonuses }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const { points, abilities } = process.pointBuy;

  useEffect(() => {
    if (abilities.length > 0) return;
    setProcess(({ ...process, pointBuy: { points, abilities: characterAbilities } }));
  }, [characterAbilities]);

  const updatePointBuy = (points: number, abilities: AbilityScore_dnd[]) => {
    setProcess((prev) => ({
      ...prev,
      pointBuy: {
        points,
        abilities
      }
    }));
  };

  const getPointCost = (value: number): number => {
    if (value <= 13) return 1;
    if (value <= 15) return 2;
    return 0;
  };

  const canSpendPoints = (ability: AbilityScore_dnd): boolean => {
    if (ability.value >= 15) return false;
    return points >= getPointCost(ability.value + 1);
  };

  const onClickAddPoint = (ability: AbilityScore_dnd) => {
    if (!canSpendPoints(ability)) return;

    const cost = getPointCost(ability.value + 1);

    updatePointBuy(
      points - cost,
      abilities.map((a) => {
        if (a.name !== ability.name) return a;
        return { ...a, value: a.value + 1 };
      })
    );
  };

  const onClickRemovePoint = (ability: AbilityScore_dnd) => {
    if (ability.value <= 8) return;

    const refund = getPointCost(ability.value);

    updatePointBuy(
      points + refund,
      abilities.map((a) => {
        if (a.name !== ability.name) return a;
        return { ...a, value: a.value - 1 };
      })
    );
  };


  return (
    <div className="ability-scores-step-point-buy">
      <h2>Points: { points }</h2>

      <div className="ability-scores-step-point-buy__list">
        {abilities.map((ability) => {
          const bonus = bonuses.find((bonus) => bonus.ability.name === shortAbilityScoreName(ability.name));

          return (
            <div key={ability.id} className="ability-scores-step-point-buy__row">
              <div className="ability-scores-step-point-buy__input">
                <Button
                  variants={['success']}
                  onClick={() => onClickAddPoint(ability)}
                >
                  +
                </Button>

                <p>{ ability.value }</p>

                <Button
                  variants={['danger']}
                  onClick={() => onClickRemovePoint(ability)}
                >
                  -
                </Button>
              </div>

              <div style={{ position: 'relative' }}>
                <AbilityScore abilityScore={{ ...ability, value: ability.value + (bonus?.ability.value ?? 0) }} />

                {bonus &&
                  <p className="ability-scores-step-point-buy__bonus">
                    { bonus?.source } +{ bonus.ability.value }
                  </p>
                }
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
