import Button from "@/components/library/Button";
import Proficiencies from "@/rulesets/dnd/components/stat-block/Proficiencies";

interface Props {
  character: CharacterDraft_5e
  updateCharacter: (value: CharacterDraft_5e) => void
  backgrounds: Background_5e[]
}


export default function BackgroundStep({ character, updateCharacter, backgrounds }: Props) {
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
                  onClick={() => updateCharacter({ ...character, background })}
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
              <p style={{ whiteSpace: 'pre-wrap', marginBottom: '0.5rem' }}><em>{ character.background.description }</em></p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {character.background.proficiencies.map((prof, i) => {
                  return <Proficiencies key={i} proficiencies={prof} noStyle={true} />;
                })}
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
