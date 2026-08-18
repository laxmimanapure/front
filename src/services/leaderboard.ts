import { api } from "./api";

export const leaderboardService = {
  async getLeaderboard() {
    const res = await api.get("/leaderboard").catch(() => ({ data: null }));
    return res.data;
  }
};
