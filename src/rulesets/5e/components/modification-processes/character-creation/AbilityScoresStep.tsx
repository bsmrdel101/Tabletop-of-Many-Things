import Button from "@/components/library/Button";
import { gameAtom } from "@/scripts/atoms/state";
import { useAtom } from "jotai";
import { useState } from "react";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => void
}


export default function AbilityScoresStep({ character, updateCharacter }: Props) {
  const [game] = useAtom<Game | null>(gameAtom);
  const [page, setPage] = useState('point-buy');


  return (
    <div className="ability-scores-step">
      <h2>Ability Scores</h2>

      <div className="ability-scores-step__top-buttons">
        <Button
          variants={['dark']}
          className={page === 'point-buy' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setPage('point-buy')}
        >
          Point Buy
        </Button>

        <Button
          variants={['dark']}
          className={page === 'standard-array' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setPage('standard-array')}
        >
          Standard Array
        </Button>

        {game?.settings.dnd?.manualAbilityEntry &&
          <Button
          variants={['dark']}
          className={page === 'manual' ? 'ability-scores-step--active-btn' : ''}
          onClick={() => setPage('manual')}
         >
            Manual
          </Button>
        }
      </div>
    </div>
  );
}

export const isAbilityScoresComplete = (character: CharacterDraft_5e): boolean => {
  return !!character;
};
