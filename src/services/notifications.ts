import { api } from "./api";

export const notificationsService = {
  async getNotifications() {
    const res = await api.get("/notifications").catch(() => ({ data: null }));
    return res.data;
  },

  async markAsRead(id: string) {
    const res = await api.patch(`/notifications/${id}/read`).catch(() => ({ data: null }));
    return res.data;
  },

  async markAllRead() {
    const res = await api.post(`/notifications/read-all`).catch(() => ({ data: null }));
    return res.data;
  }
};
