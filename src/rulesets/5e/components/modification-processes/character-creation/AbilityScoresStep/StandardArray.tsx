import Button from "@/components/library/Button";
import Table from "@/components/library/Table";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import { defaultAbilityScoreValue } from "@/rulesets/dnd/scripts/characterModificationProcess";
import AbilityScore from "@/rulesets/dnd/components/stat-block/AbilityScore";
import { shortAbilityScoreName } from "@/rulesets/dnd/scripts/utils";
import { useAtom } from "jotai";

interface Props {
  bonuses: { source: string, ability: NameValue }[]
}


export default function StandardArray({ bonuses }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const { options, abilities, assignments } = process.standardArray;

  const update = (options: number[], abilities: AbilityScore_dnd[], assignments: Record<string, number>) => {
    setProcess((prev) => ({
      ...prev,
      standardArray: {
        options,
        abilities,
        assignments
      }
    }));
  };

  const onClickSelectOption = (value: number, ability: AbilityScore_dnd) => {
    const isSelected = assignments[ability.name] === value;
    const nextAssignments = { ...assignments };

    if (isSelected) {
      delete nextAssignments[ability.name];
    } else {
      nextAssignments[ability.name] = value;
    }

    update(
      isSelected
        ? [...options, value].sort((a, b) => b - a)
        : options.filter((option) => option !== value),
      abilities.map((a) => {
        if (a.name !== ability.name) return a;
        return { ...a, value: isSelected ? defaultAbilityScoreValue : value };
      }),
      nextAssignments
    );
  };


  return (
    <div className="ability-scores-step-standard-array">
      <Table className="ability-scores-step-standard-array__table">
        <thead>
          <tr>
            <th>Select Value</th>
            <th>Final Score</th>
            <th>Bonuses</th>
          </tr>
        </thead>
        <tbody>
          {abilities.map((ability) => {
            const bonus = bonuses.find((bonus) => bonus.ability.name === shortAbilityScoreName(ability.name));
            const selectedOption = assignments[ability.name];

            return (
              <tr key={ability.name}>
                <td>
                  <div className="ability-scores-step-standard-array__options">
                    {selectedOption ?
                    <Button variants={['danger', 'empty']} onClick={() => onClickSelectOption(selectedOption, ability)}>
                      Unselect
                    </Button>
                    :
                    <>
                      {options.map((option) => {
                        return (
                          <Button key={option} variants={['empty']} onClick={() => onClickSelectOption(option, ability)}>
                            { option }
                          </Button>
                        );
                      })}
                    </>
                    }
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
