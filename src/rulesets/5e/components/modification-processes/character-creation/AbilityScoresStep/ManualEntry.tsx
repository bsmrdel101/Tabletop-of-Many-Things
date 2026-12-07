import Input from "@/components/library/Input";
import Table from "@/components/library/Table";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import AbilityScore from "@/rulesets/dnd/components/stat-block/AbilityScore";
import { shortAbilityScoreName } from "@/rulesets/dnd/scripts/utils";
import { useAtom } from "jotai";

interface Props {
  bonuses: { source: string, ability: NameValue }[]
}


export default function ManualEntry({ bonuses }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const { abilities } = process.manual;

  const update = (ability: AbilityScore_dnd, value: number) => {
    setProcess((prev) => ({
      ...prev,
      manual: {
        ...prev.manual,
        abilities: prev.manual.abilities.map((a) => {
          if (a.name !== ability.name) return a;
          return { ...a, value };
        })
      }
    }));
  };


  return (
    <div className="ability-scores-step-manual-entry">
      <Table className="ability-scores-step-manual-entry__table">
        <thead>
          <tr>
            <th>Input Value</th>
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
                  <Input
                    style={{ alignSelf: 'center' }}
                    variants={['small']}
                    value={ability.value || ''}
                    onChange={(e) => update(ability, Number(e.target.value))}
                    min={1}
                    type="number"
                  />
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