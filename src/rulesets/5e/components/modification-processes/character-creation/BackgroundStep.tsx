import Button from "@/components/library/Button";
import Proficiencies from "@/rulesets/dnd/components/stat-block/Proficiencies";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (value: CharacterDraft_5e) => void
  backgrounds: Background_5e[]
}


export default function BackgroundStep({ character, updateCharacter, backgrounds }: Props) {
  const handleUpdateCharacter = (background: Background_5e) => {
    // TODO: Add Skill_dnd to character skills intead of ProfSelectionDraft_dnd
    const source = background.name.toLowerCase();
    const skills = background.skills.map((skill) => ({ name: skill.name, source }));
    const updatedCharacterSkills = character.skills.map((skill) => {
      if (!skills.some((s) => skill.name === s.name)) return skill;
      return { ...skill, source };
    });
    const newSkills = skills.filter((skill) => !updatedCharacterSkills.some((s) => s.name === skill.name));

    const proficiencies: ProfDraft_dnd = structuredClone(character.proficiencies);

    background.proficiencies.forEach((backgroundProf) => {
      (Object.keys(backgroundProf) as (keyof Prof_dnd)[]).forEach((type) => {
        const existing = proficiencies[type];

        backgroundProf[type].forEach((name) => {
          if (!existing.some((p) => p.name === name && p.source === source)) {
            existing.push({ name, source });
          }
        });
      });
    });
    
    updateCharacter({
      ...character,
      background,
      skills: [...updatedCharacterSkills, ...newSkills],
      items: background.startingItems,
      proficiencies
    });
  };
  

  return (
    <div className="backgrounds-step">
      <div style={{ display: 'flex' }}>
        <div className="backgrounds-step__background-options">
          {backgrounds.map((background) => {
            const isSelectedBackground = character.background?.id === background.id;
            
            return (
              <div key={background.id} className="backgrounds-step__background-option">
                <Button
                  variants={['dark']}
                  style={isSelectedBackground ? { backgroundColor: 'var(--purple-dark-3)' } : {}}
                  onClick={() => handleUpdateCharacter(background)}
                >
                  { background.name }
                </Button>
              </div>
            );
          })}
        </div>

        {character.background &&
          <div style={{ width: '100%' }}>
            <h2 style={{ textDecoration: 'underline' }}>{ character.background.name }</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {character.background.description &&
                <p style={{ whiteSpace: 'pre-wrap', marginBottom: '0.5rem' }}><em>{ character.background.description }</em></p>
              }

              {character.background.skills.length > 0 &&
                <div>
                  <p><strong>Skills</strong></p>
                  <p>{ character.background.skills.map((skill) => skill.name).join(', ') }</p>
                </div>
              }

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {character.background.proficiencies.map((prof, i) => {
                  return <Proficiencies key={i} proficiencies={prof} noStyle={true} />;
                })}
              </div>

              {character.background.startingItems.length > 0 &&
                <div>
                  <p><strong>Items</strong></p>
                  <ul style={{ textAlign: 'start' }}>
                    {character.background.startingItems.map((item) => {
                      return (
                        <li key={item.itemId}>{ item.data.name }</li>
                      );
                    })}
                  </ul>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  );
}

export const isBackgroundComplete = (character: CharacterDraft_5e): boolean => {
  return !!character.background;
};
