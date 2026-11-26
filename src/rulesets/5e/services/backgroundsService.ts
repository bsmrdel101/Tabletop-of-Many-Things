import api from "@/scripts/config/axios";

interface SearchBackgrounds {
  gameId: string | null
  worldId: string | null
  hideMyContent?: boolean
  name?: string | null
}


// === GET routes === //

export const getBackgrounds = async (params: SearchBackgrounds) => {
  try {
    params = { ...params, hideMyContent: Boolean(params.hideMyContent) };
    const res = await api.get(`/api/v1/5e/backgrounds`, { params });
    return res.data;
  } catch (error) {
    console.error(error);
  }
};
