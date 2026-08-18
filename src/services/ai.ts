import { api } from "./api";

export const aiService = {
  async getAccountabilityTwinInsight() {
    const res = await api.get("/ai/accountability-twin").catch(() => ({ data: null }));
    return res.data;
  },

  async generateChallenge() {
    const res = await api.post("/ai/challenge-generator").catch(() => ({ data: null }));
    return res.data;
  },

  async getWeeklyReflection() {
    const res = await api.get("/ai/weekly-reflection").catch(() => ({ data: null }));
    return res.data;
  }
};
