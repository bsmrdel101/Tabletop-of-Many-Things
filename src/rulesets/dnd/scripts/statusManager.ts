export const statusManager = {
  getModifier: (entity: Entity_dnd, stat: string): number => {
    return entity.statuses.reduce((modifier, status) =>
      modifier + status.effects.reduce((statusModifier, effect) =>
        effect.stat === stat ? statusModifier + effect.modifier : statusModifier
      , 0)
    , 0);
  }
};
