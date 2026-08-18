import { api } from "./api";

export const podsService = {
  async getPods() {
    try {
      const res = await api.get("/pods");
      return res.data;
    } catch {
      return null;
    }
  },

  async createPod(podData: any) {
    const res = await api.post("/pods", podData).catch(() => ({ data: null }));
    return res.data;
  },

  async joinPod(inviteCode: string) {
    const res = await api.post("/pods/join", { inviteCode }).catch(() => ({ data: null }));
    return res.data;
  },

  async checkIn(podId: string, goalId: string, statusData: any) {
    const res = await api.post(`/goals/${goalId}/checkin`, { podId, ...statusData }).catch(() => ({ data: null }));
    return res.data;
  },

  async createGoal(podId: string, goalData: any) {
    const res = await api.post(`/pods/${podId}/goals`, goalData).catch(() => ({ data: null }));
    return res.data;
  },

  async deleteGoal(podId: string, goalId: string) {
    const res = await api.delete(`/pods/${podId}/goals/${goalId}`).catch(() => ({ data: null }));
    return res.data;
  },

  async startRescue(podId: string) {
    const res = await api.post(`/pods/${podId}/rescue`).catch(() => ({ data: null }));
    return res.data;
  },

  async nudgeMember(podId: string, memberName: string) {
    const res = await api.post(`/pods/${podId}/nudge`, { memberName }).catch(() => ({ data: null }));
    return res.data;
  },

  async postChatMessage(podId: string, text: string) {
    const res = await api.post(`/pods/${podId}/chat`, { text }).catch(() => ({ data: null }));
    return res.data;
  },

  async getCheckIns(podId: string) {
    const res = await api.get(`/pods/checkins/${podId}`).catch(() => ({ data: [] }));
    return res.data;
  },

  async removeMember(podId: string, memberId: string) {
    const res = await api.post(`/pods/${podId}/remove-member`, { memberId }).catch(() => ({ data: null }));
    return res.data;
  },

  async deletePod(podId: string) {
    const res = await api.delete(`/pods/${podId}`).catch(() => ({ data: null }));
    return res.data;
  }
};
