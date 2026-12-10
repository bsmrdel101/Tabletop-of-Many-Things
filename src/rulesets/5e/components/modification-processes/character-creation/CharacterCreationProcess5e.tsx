import ModificationProcess from "@/components/ModificationProcess";
import useCharacterCreationProcess5e from "@/rulesets/5e/hooks/useCharacterCreationProcess5e";

interface Props {
  showCharacterCreation: boolean
  setShowCharacterCreation: (value: boolean) => void
  refetch: () => void
}


export default function CharacterCreationProcess5e({ showCharacterCreation, setShowCharacterCreation, refetch }: Props) {
  const { steps, onClose, onFinish } = useCharacterCreationProcess5e({ setShowCharacterCreation, refetch });

  
  return (
    <ModificationProcess
      open={showCharacterCreation}
      onClose={onClose}
      onFinish={onFinish}
      steps={steps}
      className="dnd-character-modification-process"
    />
  );
}
