import { ReactNode } from "react";
import Button from "@/components/library/Button";
import { getTotalClassLevels } from "@/rulesets/dnd/scripts/characterModificationProcess";

interface ClassOption {
  id: number
  name: string
}

interface CharacterClassLevel {
  classId: number
  lvl: number
}

interface Props<TClass extends ClassOption> {
  characterLevel: number
  classes: TClass[]
  characterClasses: CharacterClassLevel[]
  focusedClass: TClass | null
  onFocusClass: (selectedClass: TClass) => void
  onAddClassLevel: (selectedClass: TClass) => void
  onRemoveClassLevel: (selectedClass: TClass) => void
  renderClassDetails: (selectedClass: TClass) => ReactNode
}


export default function ClassLevelsStep<TClass extends ClassOption>({
  characterLevel,
  classes,
  characterClasses,
  focusedClass,
  onFocusClass,
  onAddClassLevel,
  onRemoveClassLevel,
  renderClassDetails
}: Props<TClass>) {
  const totalLevel = getTotalClassLevels(characterClasses);
  const canAddLevel = totalLevel < characterLevel;


  return (
    <div className="classes-step">
      {totalLevel > characterLevel &&
        <h2 style={{ color: 'var(--red-500)' }}>Character should be lvl { characterLevel }</h2>
      }

      <div style={{ display: 'flex' }}>
        <div className="classes-step__class-options">
          {classes.map((selectedClass) => {
            const characterClass = characterClasses.find((item) => item.classId === selectedClass.id);
            const isFocusedClass = selectedClass.id === focusedClass?.id;

            return (
              <div key={selectedClass.id} className="classes-step__class-option">
                <Button
                  style={isFocusedClass ? { backgroundColor: 'var(--purple-400)' } : {}}
                  variants={['dark']}
                  onClick={() => onFocusClass(selectedClass)}
                >
                  { selectedClass.name }
                </Button>

                <div style={{ alignContent: 'center', position: 'relative' }}>
                  {characterClass &&
                    <div className="classes-step__lvl-container">
                      <p>Lvl { characterClass.lvl }</p>
                      <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <Button
                          variants={['success']}
                          onClick={() => onAddClassLevel(selectedClass)}
                          disabled={!canAddLevel}
                        >
                          +
                        </Button>
                        <Button
                          variants={['danger']}
                          onClick={() => onRemoveClassLevel(selectedClass)}
                        >
                          -
                        </Button>
                      </div>
                    </div>
                  }

                  {(isFocusedClass && !characterClass && canAddLevel) &&
                    <Button
                      className="classes-step__class-select-btn"
                      variants={['small']}
                      onClick={() => onAddClassLevel(selectedClass)}
                    >
                      Add Class
                    </Button>
                  }
                </div>
              </div>
            );
          })}
        </div>

        {focusedClass &&
          <div style={{ width: '100%' }}>
            <h2 style={{ textDecoration: 'underline' }}>{ focusedClass.name }</h2>
            <hr style={{ margin: '1rem' }} />
            { renderClassDetails(focusedClass) }
          </div>
        }
      </div>
    </div>
  );
}
