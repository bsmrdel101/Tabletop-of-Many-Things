import { editCharacterHealth } from "@/rulesets/dnd/services/charactersService";
import { statManager } from "./statManager";


export const healEntity = async (entity: Entity_dnd, amount: number, room: string) => {
  const maxHp = statManager.getMaxHp(entity);
  if (entity.hp === maxHp || amount === 0) return;

  const newHp = Math.min(entity.hp + amount, maxHp);

  if (entity.kind === 'character') {
    await editCharacterHealth(entity.id, newHp, entity.tempHp);
  }
};

export const dmgEntity = async (entity: Entity_dnd, amount: number, room: string) => {
  if (amount === 0) return;
  const maxHp = statManager.getMaxHp(entity);
  const actualDmg = Math.max(0, amount - entity.tempHp);
  const tempHp = Math.max(0, entity.tempHp - amount);
  const hp = entity.hp - actualDmg;
  const newHp = Math.max(0, hp);

  if (hp <= -maxHp) {
    // TODO: Kill entity
    return;
  }

  if (entity.kind === 'character') {
    await editCharacterHealth(entity.id, newHp, tempHp);
  }
};

export const grantTempHp = async (entity: Entity_dnd, amount: number, room: string) => {
  if (amount <= 0) return;

  if (entity.kind === 'character') {
    await editCharacterHealth(entity.id, entity.hp, amount);
  }
};
