import Button from "@/components/library/Button";
import Table from "@/components/library/Table";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import AbilityScore from "@/rulesets/dnd/components/stat-block/AbilityScore";
import { shortAbilityScoreName } from "@/rulesets/dnd/scripts/utils";
import { useAtom } from "jotai";

interface Props {
  bonuses: { source: string, ability: NameValue }[]
}


export default function PointBuy({ bonuses }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const { points, abilities } = process.pointBuy;

  const update = (points: number, abilities: AbilityScore_dnd[]) => {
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

    update(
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

    update(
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

      <Table className="ability-scores-step-point-buy__table">
        <thead>
          <tr>
            <th>Spend Points</th>
            <th>Final Score</th>
            <th>Bonuses</th>
          </tr>
        </thead>
        <tbody>
          {abilities.map((ability) => {
            const bonus = bonuses.find((bonus) => bonus.ability.name === shortAbilityScoreName(ability.name));

            return (
              <tr key={ability.name}>
                <td>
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
                </td>
                <td>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <AbilityScore abilityScore={{ ...ability, value: ability.value + (bonus?.ability.value ?? 0) }} />
                  </div>
                </td>
                <td>
                  {bonus &&
                    <p>{ bonus.source } +{ bonus.ability.value }</p>
                  }
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}
