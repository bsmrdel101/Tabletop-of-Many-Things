import { rollCheck } from "../../scripts/gameplayMechanics";
import { memo } from "react";
import SavingThrow from "../stat-block/SavingThrow";
import { profFromLvl } from "../../scripts/gameSystemsInfo";
import { getAbilityScoreMod } from "../../scripts/utils";

interface Props {
  abilityScores: AbilityScore_dnd[]
  lvl: number
}


function SavingThrows({ abilityScores, lvl }: Props) {
  const handleRollCheck = (abilityScore: AbilityScore_dnd) => {
    rollCheck(getAbilityScoreMod(abilityScore.value));
  };


  return (
    <div className="character-sheet-saving-throws">
      <h3 className="character-sheet-saving-throws__title">Saving Throws</h3>
      <div className="character-sheet-saving-throws__list">
        {abilityScores.map((abilityScore: AbilityScore_dnd) => {
          return (
            <SavingThrow
              key={abilityScore.name}
              abilityScore={abilityScore}
              prof={abilityScore.prof ? profFromLvl(lvl) : 0}
              onClick={handleRollCheck}
            />
          );
        })}
      </div>
    </div>
  );
}

export default memo(SavingThrows);
