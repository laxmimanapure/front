import { api } from "./api";

export const voiceService = {
  async uploadJournal(formData: FormData) {
    const res = await api.post("/voice/journal", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }).catch(() => ({ data: null }));
    return res.data;
  }
};
