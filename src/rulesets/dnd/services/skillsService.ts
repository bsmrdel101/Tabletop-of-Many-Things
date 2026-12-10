import api from "@/scripts/config/axios";

interface SearchSkills {
  gameId: string | null
  worldId: string | null
}


// === GET routes === //

export const getSkills = async (params: SearchSkills): Promise<Skill_dnd[]> => {
  try {
    const res = await api.get('/api/v1/dnd/skills', { params });
    return res.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
