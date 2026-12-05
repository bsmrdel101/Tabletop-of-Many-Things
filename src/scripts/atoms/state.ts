import { atom } from 'jotai';

export const userAtom = atom<User>({ pubId: '', img: '', displayName: '', email: '', accessLevel: 0, settings: {} });
export const gameAtom = atom<Game | null>(null);
export const roomAtom = atom<string>('');
export const dialogsAtom = atom<{ order: number, div: HTMLDivElement }[]>([]);
export const characterCreationProcess5eAtom = atom<CharacterCreationProcess_5e>({
  focusedClass: null,
  itemPage: 'gear',
  selectedChoices: {},
  abilityScoreMethod: null,
  pointBuy: { points: 27, abilities: [] },
  standardArray: { options: [15, 14, 13, 12, 10, 8], abilities: [] },
  manual: { abilities: [] }
});
