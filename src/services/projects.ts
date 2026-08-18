import { api } from "./api";

export const projectsService = {
  async getProjects() {
    try {
      const res = await api.get("/projects");
      return res.data;
    } catch {
      return null;
    }
  },

  async createProject(projData: any) {
    const res = await api.post("/projects", projData).catch(() => ({ data: null }));
    return res.data;
  },

  async joinProject(inviteCode: string) {
    const res = await api.post("/projects/join", { inviteCode }).catch(() => ({ data: null }));
    return res.data;
  },

  async addTaskToProject(projectId: string, taskData: any) {
    const res = await api.post(`/projects/${projectId}/tasks`, taskData).catch(() => ({ data: null }));
    return res.data;
  },

  async updateTaskStatus(projectId: string, taskId: string, status: string) {
    const res = await api.patch(`/projects/${projectId}/tasks/${taskId}/status`, { status }).catch(() => ({ data: null }));
    return res.data;
  },

  async updateTaskChecklist(projectId: string, taskId: string, checklistIndex: number, completed: boolean) {
    const res = await api.patch(`/projects/${projectId}/tasks/${taskId}/checklist`, { checklistIndex, completed }).catch(() => ({ data: null }));
    return res.data;
  },

  async addTaskComment(projectId: string, taskId: string, text: string) {
    const res = await api.post(`/projects/${projectId}/tasks/${taskId}/comments`, { text }).catch(() => ({ data: null }));
    return res.data;
  },

  async runAITaskBreakdown(projectId: string, promptText: string) {
    const res = await api.post(`/projects/${projectId}/ai-breakdown`, { promptText }).catch(() => ({ data: null }));
    return res.data;
  },

  async applyAITaskRecommendations(projectId: string) {
    const res = await api.post(`/projects/${projectId}/apply-ai-rec`).catch(() => ({ data: null }));
    return res.data;
  },

  async planSprintWithAI(projectId: string) {
    const res = await api.post(`/projects/${projectId}/plan-sprint`).catch(() => ({ data: null }));
    return res.data;
  },

  async postProjectChatMessage(projectId: string, text: string) {
    const res = await api.post(`/projects/${projectId}/chat`, { text }).catch(() => ({ data: null }));
    return res.data;
  },

  async addChecklistSubtask(projectId: string, taskId: string, item: string) {
    const res = await api.post(`/projects/${projectId}/tasks/${taskId}/checklist`, { item }).catch(() => ({ data: null }));
    return res.data;
  }
};
