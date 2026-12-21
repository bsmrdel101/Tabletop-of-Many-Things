import BoxStat from "@/components/BoxStat";
import { profFromLvl } from "@/rulesets/dnd/scripts/gameSystemsInfo";
import { numPrefix } from "@/scripts/tools/utils";
import { useState } from "react";
import EditArmorDialog from "./dialogs/EditArmorDialog";
import { rollInitiative } from "../../scripts/gameplayMechanics";
import Img from "@/components/library/Img";
import { statManager } from "../../scripts/statManager";

interface Props {
  character: Character_dnd
}


export default function MainStats({ character }: Props) {
  const [editAcOpen, setEditAcOpen] = useState(false);
  const init = statManager.getInitiative(character);


  return (
    <div className="main-stats">
      <EditArmorDialog open={editAcOpen} setOpen={setEditAcOpen} character={character} />

      <div className="main-stats__row">
        <div className="main-stats__ac" onClick={() => setEditAcOpen(true)}>
          <Img src="/images/game/shield.svg" />
          <p>{ character.ac }</p>
        </div>

        <div className="main-stats__column">
          <BoxStat title="Proficiency">
            <p>+{ profFromLvl(character.lvl) }</p>
          </BoxStat>
          <BoxStat title="Initiative" onClick={() => rollInitiative(init)}>
            <p>{ numPrefix(init) }</p>
          </BoxStat>
        </div>
      </div>
    </div>
  );
}
