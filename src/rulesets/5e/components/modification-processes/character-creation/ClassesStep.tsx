import { CharacterDraft5e } from "@/rulesets/5e/hooks/useCharacterDraft";
import Img from "@/components/library/Img";
import Proficiencies from "@/rulesets/dnd/components/stat-block/Proficiencies";
import { fullAbilityScoreName } from "@/rulesets/dnd/scripts/utils";
import { areClassLevelsComplete } from "@/rulesets/dnd/scripts/characterModificationProcess";
import ClassLevelsStep from "@/rulesets/dnd/components/modification-processes/ClassLevelsStep";
import { useAtom } from "jotai";
import { characterCreationProcess5eAtom } from "@/rulesets/5e/scripts/atoms/state";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (callback: (character: CharacterDraft_5e) => CharacterDraft_5e) => void
  classes: Class_5e[]
}


export default function ClassesStep({ character, updateCharacter, classes }: Props) {
  const [process, setProcess] = useAtom<CharacterCreationProcess_5e>(characterCreationProcess5eAtom);

  const onClickAddClassLevel = (selectedClass: Class_5e) => {
    updateCharacter((prev) => CharacterDraft5e.addClassLevel(prev, selectedClass));
  };

  const onClickRemoveClassLevel = (selectedClass: Class_5e) => {
    const isPrimaryClass = character.classes[0].classId === selectedClass.id;
    const isRemovingClass = character.classes[0].lvl === 1 && isPrimaryClass;

    if (isRemovingClass) {
      setProcess((prev) => ({ ...prev, selectedChoices: {} }));
    }

    updateCharacter((prev) => CharacterDraft5e.removeClassLevel(prev, selectedClass));
  };


  return (
    <ClassLevelsStep
      characterLevel={character.lvl}
      classes={classes}
      characterClasses={character.classes}
      focusedClass={process.focusedClass}
      onFocusClass={(selectedClass) => setProcess((prev) => ({ ...prev, focusedClass: selectedClass }))}
      onAddClassLevel={onClickAddClassLevel}
      onRemoveClassLevel={onClickRemoveClassLevel}
      renderClassDetails={(selectedClass) => (
        <>
          {selectedClass.img &&
            <Img
              style={{ width: '8rem', marginBottom: '0.3rem' }}
              src={selectedClass.img}
              alt={selectedClass.name}
            />
          }
          {selectedClass.description &&
            <p style={{ whiteSpace: 'pre-wrap' }}><em>{ selectedClass.description }</em></p>
          }
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <p><strong>Base HP: </strong> { selectedClass.hitDice }</p>
            <p><strong>Saving Throws: </strong> { selectedClass.saves.map((save) => fullAbilityScoreName(save)).join(', ') }</p>
            <Proficiencies proficiencies={selectedClass.proficiencies} noStyle={true} />
            <div>
              <p><strong>Subclasses</strong></p>
              <ul>
                { selectedClass.subclasses.map((subclass) => <li key={subclass.id}>{ subclass.name }</li>) }
              </ul>
            </div>
          </div>
        </>
      )}
    />
  );
}

export const isClassesComplete = (character: CharacterDraft_5e): boolean => {
  return areClassLevelsComplete(character.lvl, character.classes);
};
