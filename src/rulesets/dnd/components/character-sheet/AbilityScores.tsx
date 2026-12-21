import AbilityScore from "@/rulesets/dnd/components/stat-block/AbilityScore";
import { rollCheck } from "../../scripts/gameplayMechanics";
import { memo } from "react";
import { getAbilityScoreMod } from "../../scripts/utils";

interface Props {
  abilityScores: AbilityScore_dnd[]
}


function AbilityScores({ abilityScores }: Props) {
  const handleRollCheck = (abilityScore: AbilityScore_dnd) => {
    rollCheck(getAbilityScoreMod(abilityScore.value));
  };


  return (
    <div className="character-sheet-ability-scores">
      {abilityScores.map((abilityScore: AbilityScore_dnd) => {
        return (
          <AbilityScore
            key={abilityScore.name}
            abilityScore={abilityScore}
            onClick={handleRollCheck}
          />
        );
      })}
    </div>
  );
}

export default memo(AbilityScores);
