import Button from "@/components/library/Button";
import { gameAtom } from "@/scripts/atoms/state";
import { useAtom } from "jotai";
import { useEffect } from "react";
import PointBuy from "./PointBuy";
import StandardArray from "./StandardArray";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";
import ManualEntry from "./ManualEntry";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => void
}


export default function AbilityScoresStep({ character, updateCharacter }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);
  const [game] = useAtom<Game | null>(gameAtom);

  useEffect(() => {
    updateCharacter((prev) => ({ ...prev, abilityScores: getScores() }));
  }, [
    process.abilityScoreMethod,
    process.pointBuy.abilities,
    process.standardArray.abilities,
    process.manual.abilities
  ]);

  const getScores = (): AbilityScore_dnd[] => {
    switch (process.abilityScoreMethod) {
      case 'point-buy':
        return process.pointBuy.abilities;
      case 'standard-array':
        return process.standardArray.abilities;
      case 'manual':
        return process.manual.abilities;
      default:
        return character.abilityScores;
    }
  };

  const bonuses = [
    ...(character.race?.abilityBonuses ?? []).map((a) => ({ source: character.race?.name ?? '', ability: a })),
    ...(character.subrace?.abilityBonuses ?? []).map((a) => ({ source: character.subrace?.name ?? '', ability: a }))
  ];


  return (
    <div className="ability-scores-step">
      <div className="ability-scores-step__top-buttons">
        <Button
          variants={['dark']}
          className={process.abilityScoreMethod === 'point-buy' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setProcess({ ...process, abilityScoreMethod: 'point-buy' })}
        >
          Point Buy
        </Button>

        <Button
          variants={['dark']}
          className={process.abilityScoreMethod === 'standard-array' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setProcess({ ...process, abilityScoreMethod: 'standard-array' })}
        >
          Standard Array
        </Button>

        {character.settings.manualAbilityEntry &&
          <Button
          variants={['dark']}
          className={process.abilityScoreMethod === 'manual' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setProcess({ ...process, abilityScoreMethod: 'manual' })}
         >
            Manual
          </Button>
        }
      </div>

      {process.abilityScoreMethod === 'point-buy' &&
        <PointBuy bonuses={bonuses} />
      }
      {process.abilityScoreMethod === 'standard-array' &&
        <StandardArray bonuses={bonuses} />
      }
      {process.abilityScoreMethod === 'manual' &&
        <ManualEntry bonuses={bonuses} />
      }
    </div>
  );
}

export const isAbilityScoresComplete = (character: CharacterDraft_5e): boolean => {
  const [process] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);

  if (process.abilityScoreMethod === 'point-buy') {
    return process.pointBuy.points === 0;
  } else if (process.abilityScoreMethod === 'standard-array') {
    return process.standardArray.options.length === 0;
  }
  
  return !!process.abilityScoreMethod && character.abilityScores.length > 0;
};
