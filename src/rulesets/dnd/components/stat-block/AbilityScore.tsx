import { numPrefix } from "@/scripts/tools/utils";
import { getAbilityScoreMod } from "../../scripts/utils";

interface Props {
  abilityScore: AbilityScore_dnd
  onClick?: (abilityScore: AbilityScore_dnd) => void
}


export default function AbilityScore({ abilityScore, onClick }: Props) {
  const className = `ability-score${onClick ? '': ' ability-score--no-hover'}`;
  
  
  return (
    <div className={className} onClick={() => onClick?.(abilityScore)}>
      <p className="ability-score__name">{ abilityScore.name.toUpperCase() }</p>
      <p className="ability-score__value">{ abilityScore.value }</p>
      <p className="ability-score__mod">{ numPrefix(getAbilityScoreMod(abilityScore.value)) }</p>
    </div>
  );
}
