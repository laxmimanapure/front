import React, { createContext, useContext, useState, useEffect } from "react";
import type { UserProfile } from "../services/auth";
import { podsService } from "../services/pods";
import { notificationsService } from "../services/notifications";
import { aiService } from "../services/ai";
import { authService } from "../services/auth";
import { projectsService } from "../services/projects";
import { io, Socket } from "socket.io-client";

export interface Goal {
  id: string;
  title: string;
  frequency: string;
  startDate: string;
  endDate: string;
  completedToday: boolean;
  checkedInToday?: boolean;
  streak: number;
  completionRate: number;
}

export interface PodMember {
  userId: string;
  name: string;
  checkedInToday: boolean;
  streak: number;
  mood?: string;
  avatar?: string;
}

export interface Pod {
  id: string;
  name: string;
  description: string;
  category: string;
  frequency: string;
  startDate: string;
  endDate: string;
  maxMembers: number;
  isPrivate: boolean;
  inviteCode: string;
  members: PodMember[];
  goals: Goal[];
  sharedStreak: number;
  rescueTokens: number;
  rescueSessionActive: boolean;
  health: number;
  lastActivity: string;
  isOwner: boolean;
  chat?: { user: string; text: string; time: string }[];
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  category: string;
  status: "Backlog" | "To Do" | "In Progress" | "Review" | "Testing" | "Done";
  priority: "Low" | "Medium" | "High" | "Critical";
  assignedTo: string;
  deadline: string;
  progress: number;
  estimatedHours: number;
  dependencies: string[];
  xpReward: number;
  acceptanceCriteria: string[];
  checklist: { item: string; completed: boolean }[];
  comments: { user: string; text: string; date: string }[];
  lastActivity: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  deadline: string;
  isPrivate: boolean;
  techStack: string[];
  githubRepo: string;
  members: string[];
  sprintsCount: number;
  currentSprint: number;
  healthScore: number;
  progress: number;
  tasks: Task[];
  status: string;
  isOwner: boolean;
  chat?: { user: string; text: string; time: string }[];
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj_demo_123",
    name: "Astra Platform Rewrite",
    description: "Re-platforming the legacy microservices to unified Rust codebase and GRPC APIs.",
    deadline: "2026-09-30",
    isPrivate: true,
    techStack: ["React", "Rust", "gRPC", "PostgreSQL"],
    githubRepo: "github.com/company/astra-core",
    members: ["Laxmi", "Rahul", "Priya", "Aman"],
    sprintsCount: 4,
    currentSprint: 1,
    healthScore: 85,
    progress: 35,
    status: "Active",
    isOwner: true,
    chat: [
      { user: "Rahul", text: "Hey team, finished setting up the Rust grpc server template.", time: new Date(Date.now() - 3600000).toISOString() },
      { user: "Priya", text: "Awesome! I am working on schemas.", time: new Date(Date.now() - 1800000).toISOString() }
    ],
    tasks: [
      {
        id: "task_1",
        projectId: "proj_demo_123",
        title: "Setup Rust grpc server architecture & configs",
        description: "Configure cargo workspace, build.rs protobuf compiler, and setup connection configuration layers.",
        status: "Done",
        category: "Backend",
        priority: "High",
        assignedTo: "Rahul",
        deadline: "2026-08-20",
        progress: 100,
        estimatedHours: 8,
        dependencies: [],
        xpReward: 40,
        acceptanceCriteria: [],
        checklist: [
          { item: "Setup Cargo workspace structure", completed: true },
          { item: "Write build.rs proto compiler", completed: true },
          { item: "Configure database pool in server start", completed: true }
        ],
        comments: [
          { user: "Rahul", text: "PR is merged. Ready for DB connection testing.", date: "Yesterday" }
        ],
        lastActivity: "Completed by Rahul"
      },
      {
        id: "task_2",
        projectId: "proj_demo_123",
        title: "Design PostgreSQL compound indexing schemas",
        description: "Identify query parameters on heavy usage tables and configure indexes for performance alignment.",
        status: "In Progress",
        category: "Database",
        priority: "Medium",
        assignedTo: "Priya",
        deadline: "2026-08-22",
        progress: 33,
        estimatedHours: 6,
        dependencies: [],
        xpReward: 30,
        acceptanceCriteria: [],
        checklist: [
          { item: "Identify index columns in users table", completed: true },
          { item: "Write schema migration SQL", completed: false },
          { item: "Run explain plans to verify performance index optimization", completed: false }
        ],
        comments: [],
        lastActivity: "Updated by Priya"
      },
      {
        id: "task_3",
        projectId: "proj_demo_123",
        title: "Implement frontend dashboard layout tabs",
        description: "Align Project Mode dashboard tabs to match Goal Mode style guidelines cleanly.",
        status: "Done",
        category: "Frontend",
        priority: "High",
        assignedTo: "Laxmi",
        deadline: "2026-08-15",
        progress: 100,
        estimatedHours: 8,
        dependencies: [],
        xpReward: 40,
        acceptanceCriteria: [],
        checklist: [
          { item: "Build tab selector component", completed: true },
          { item: "Format spline chart data representation", completed: true }
        ],
        comments: [],
        lastActivity: "Completed by Laxmi"
      }
    ]
  }
];

export interface Notification {
  id: string;
  type: "streak_at_risk" | "rescue_started" | "challenge_ready" | "weekly_reflection_ready" | "task_stalled" | "milestone_achieved" | "standup_reminder" | "peer_nudge";
  message: string;
  isRead: boolean;
  date: string;
  mode: "goal" | "project";
}

interface GoalPodContextType {
  socket: Socket | null;
  mode: "goal" | "project";
  setMode: (mode: "goal" | "project") => void;
  user: UserProfile | null;
  xp: number;
  level: number;
  addXP: (amount: number) => void;
  pods: Pod[];
  activePodId: string | null;
  setActivePodId: (id: string | null) => void;
  activePod: Pod | null;
  createPod: (podData: any) => Promise<void>;
  joinPod: (inviteCode: string) => Promise<boolean>;
  deletePod: (podId: string) => Promise<void>;
  createGoal: (podId: string, goalData: any) => Promise<void>;
  removeGoal: (podId: string, goalId: string) => Promise<void>;
  checkInGoal: (podId: string, goalId: string, mood: string, note: string) => Promise<void>;
  nudgeMember: (podId: string, memberName: string) => Promise<void>;
  removeMember: (podId: string, memberId: string) => Promise<void>;
  startStreakRescue: (podId: string) => Promise<void>;
  sendPodChatMessage: (podId: string, text: string) => Promise<void>;
  projects: Project[];
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  activeProject: Project | null;
  createProject: (projData: any) => Promise<void>;
  joinProject: (inviteCode: string) => Promise<boolean>;
  addTaskToProject: (projectId: string, task: any) => Promise<void>;
  updateTaskStatus: (projectId: string, taskId: string, newStatus: Task["status"]) => Promise<void>;
  updateTaskChecklist: (projectId: string, taskId: string, checklistIndex: number, completed: boolean) => Promise<void>;
  addChecklistSubtask: (projectId: string, taskId: string, item: string) => Promise<void>;
  addTaskComment: (projectId: string, taskId: string, text: string) => Promise<void>;
  runAITaskBreakdown: (projectId: string, prompt: string) => Promise<void>;
  applyAITaskRecommendations: (projectId: string) => Promise<void>;
  planSprintWithAI: (projectId: string) => Promise<void>;
  triggerMilestoneCheck: (projectId: string) => Promise<void>;
  sendProjectChatMessage: (projectId: string, text: string) => Promise<void>;
  notifications: Notification[];
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  weeklyChallenge: any;
  weeklyReflection: any;
  setWeeklyChallenge: (challenge: any) => void;
  setWeeklyReflection: (reflection: any) => void;
  isLoading: boolean;
  refreshData: () => Promise<void>;
}

const GoalPodContext = createContext<GoalPodContextType | undefined>(undefined);

export function GoalPodProvider({ children, user: initialUser }: { children: React.ReactNode; user: UserProfile | null }) {
  const [mode, setMode] = useState<"goal" | "project">(() => {
    return (localStorage.getItem("mode") as "goal" | "project") || "goal";
  });
  const [user, setUser] = useState<UserProfile | null>(initialUser);
  const [xp, setXp] = useState(340);
  const [level, setLevel] = useState(3);
  const [pods, setPods] = useState<Pod[]>([]);
  const [activePodId, setActivePodId] = useState<string | null>(() => {
    return localStorage.getItem("activePodId");
  });
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    return localStorage.getItem("activeProjectId");
  });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);

  const activePodIdRef = React.useRef<string | null>(activePodId);
  const activeProjectIdRef = React.useRef<string | null>(activeProjectId);
  const prevPodIdRef = React.useRef<string | null>(null);
  const aiFetchedRef = React.useRef(false);


  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);

  useEffect(() => {
    activePodIdRef.current = activePodId;
    if (activePodId) {
      localStorage.setItem("activePodId", activePodId);
    } else {
      localStorage.removeItem("activePodId");
    }
  }, [activePodId]);

  useEffect(() => {
    activeProjectIdRef.current = activeProjectId;
    if (activeProjectId) {
      localStorage.setItem("activeProjectId", activeProjectId);
    } else {
      localStorage.removeItem("activeProjectId");
    }
  }, [activeProjectId]);

  const [weeklyChallenge, setWeeklyChallenge] = useState({
    title: "The Ultimate Consistency Quest",
    description: "Achieve a perfect 7-day streak across all your active Pods. No rescue tokens allowed!",
    difficulty: "Medium",
    xpReward: 150,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    accepted: false
  });

  const [weeklyReflection, setWeeklyReflection] = useState({
    consistencyScore: 88,
    bestDay: "Friday (100% check-ins)",
    worstDay: "Wednesday (Typical skip day for your pod members)",
    moodTrend: "Positive & Focused",
    summary: "Your Pod is doing exceptionally well with an 88% overall consistency. You've protected your streak successfully. Watch out for Wednesdays, as that is your team's historical drop-off point.",
    suggestions: [
      "Set reminders for Wednesdays around 6 PM.",
      "Encourage Aman who has a lower completion rate this week.",
      "Initiate a pre-emptive peer nudge on Wednesday afternoons."
    ]
  });

  // Fetch session data from DB
  const refreshData = async (includeAI = false) => {
    if (!initialUser) return;
    setIsLoading(true);
    try {
      // Refresh User profile to get updated Level and XP
      const freshUser = await authService.getMe();
      if (freshUser) {
        setUser(freshUser);
        // @ts-ignore
        if (freshUser.xp !== undefined) setXp(freshUser.xp);
        // @ts-ignore
        if (freshUser.level !== undefined) setLevel(freshUser.level);
      }

      // Fetch pods
      const fetchedPods = await podsService.getPods();
      if (fetchedPods) {
        setPods(fetchedPods);
        if (fetchedPods.length > 0) {
          const savedPodId = localStorage.getItem("activePodId");
          const exists = fetchedPods.some((p: Pod) => p.id === savedPodId);
          if (exists) {
            setActivePodId(savedPodId);
          } else {
            setActivePodId(fetchedPods[0].id);
          }
        } else {
          setActivePodId(null);
        }
      }

      // Fetch projects from backend
      const fetchedProjects = await projectsService.getProjects();
      if (fetchedProjects) {
        setProjects(fetchedProjects);
        if (fetchedProjects.length > 0) {
          setActiveProjectId((prev) => {
            const exists = fetchedProjects.some((p: Project) => p.id === prev);
            return exists ? prev : fetchedProjects[0].id;
          });
        } else {
          setActiveProjectId(null);
        }
      }

      // Fetch notifications
      const fetchedNotifs = await notificationsService.getNotifications();
      if (fetchedNotifs) {
        setNotifications(fetchedNotifs);
      }

      if (includeAI && !aiFetchedRef.current) {
        aiFetchedRef.current = true;
        // Fetch AI challenge
        const challenge = await aiService.generateChallenge();
        if (challenge) {
          setWeeklyChallenge(challenge);
        }

        // Fetch AI reflections
        const reflection = await aiService.getWeeklyReflection();
        if (reflection) {
          setWeeklyReflection(reflection);
        }
      }
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Run on load
  useEffect(() => {
    refreshData(true);
  }, [initialUser]);

  // Socket.IO client connection setup
  useEffect(() => {
    const token = authService.getToken();
    if (!user || !token) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      return;
    }

    const socketUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

    const newSocket = io(socketUrl, {
      auth: { token },
      transports: ["websocket", "polling"]
    });

    newSocket.on("connect", () => {
      console.log("📡 Connected to Socket.IO Server");
      // Join user room
      newSocket.emit("join-user", user.id);
      // Rejoin active rooms if they exist
      if (activePodIdRef.current) {
        newSocket.emit("join-pod", activePodIdRef.current);
      }
      if (activeProjectIdRef.current) {
        newSocket.emit("join_project", activeProjectIdRef.current);
      }
    });

    newSocket.on("pod_deleted", (data: any) => {
      console.log("📡 pod_deleted received via socket:", data.podId);
      setPods((prevPods) => prevPods.filter((p) => p.id !== data.podId));
      setActivePodId((prevActive) => (prevActive === data.podId ? null : prevActive));
    });

    newSocket.on("pod_updated", (updatedPod: any) => {
      console.log("📡 pod_updated received via socket:", updatedPod.id);
      setPods((prevPods) =>
        prevPods.map((p) => {
          if (p.id === updatedPod.id) {
            const mergedGoals = updatedPod.goals.map((newGoal: any) => {
              const oldGoal = p.goals.find((g) => g.id === newGoal.id);
              if (oldGoal) {
                return {
                  ...newGoal,
                  completedToday: oldGoal.completedToday,
                  checkedInToday: oldGoal.checkedInToday,
                  streak: oldGoal.streak,
                  completionRate: oldGoal.completionRate
                };
              }
              return newGoal;
            });
            return {
              ...updatedPod,
              goals: mergedGoals
            };
          }
          return p;
        })
      );
    });

    newSocket.on("pod:goal-created", (data: any) => {
      console.log("📡 pod:goal-created received via socket:", data);
      setPods((prevPods) =>
        prevPods.map((p) => {
          if (p.id === data.podId) {
            const alreadyExists = p.goals.some((g) => g.id === data.goal.id);
            if (!alreadyExists) {
              return {
                ...p,
                goals: [...p.goals, data.goal]
              };
            }
          }
          return p;
        })
      );
    });

    newSocket.on("pod:goal-removed", (data: any) => {
      console.log("📡 pod:goal-removed received via socket:", data);
      setPods((prevPods) =>
        prevPods.map((p) => {
          if (p.id === data.podId) {
            return {
              ...p,
              goals: p.goals.filter((g) => g.id !== data.goalId)
            };
          }
          return p;
        })
      );
    });

    newSocket.on("notification:new", (notification: any) => {
      console.log("📡 notification:new received via socket:", notification);
      setNotifications((prev) => {
        const exists = prev.some((n) => n.id === notification.id);
        if (exists) return prev;
        return [notification, ...prev];
      });
    });

    newSocket.on("new_message", (data: any) => {
      console.log("📡 new_message received via socket:", data.podId);
      setPods((prevPods) =>
        prevPods.map((p) => {
          if (p.id === data.podId) {
            const chatArray = p.chat || [];
            const alreadyExists = chatArray.some(
              (c: any) => c._id === data.message._id || c.id === data.message.id
            );
            if (!alreadyExists) {
              return {
                ...p,
                chat: [...chatArray, data.message]
              };
            }
          }
          return p;
        })
      );
    });

    newSocket.on("project_updated", (updatedProject: any) => {
      console.log("📡 project_updated received via socket:", updatedProject.id);
      setProjects((prevProjects) => {
        const exists = prevProjects.some(p => p.id === updatedProject.id);
        if (exists) {
          return prevProjects.map((p) => p.id === updatedProject.id ? updatedProject : p);
        } else {
          return [...prevProjects, updatedProject];
        }
      });
    });

    newSocket.on("disconnect", () => {
      console.log("🔌 Disconnected from Socket.IO Server");
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [user?.id]);

  // Sync Room Membership on selection changes
  useEffect(() => {
    if (!socket) return;

    if (prevPodIdRef.current && prevPodIdRef.current !== activePodId) {
      socket.emit("leave-pod", prevPodIdRef.current);
    }

    if (activePodId) {
      socket.emit("join-pod", activePodId);
      prevPodIdRef.current = activePodId;
    } else {
      prevPodIdRef.current = null;
    }
  }, [socket, activePodId]);

  const prevProjectIdRef = React.useRef<string | null>(null);

  useEffect(() => {
    if (!socket) return;

    if (prevProjectIdRef.current && prevProjectIdRef.current !== activeProjectId) {
      socket.emit("leave_project", prevProjectIdRef.current);
    }

    if (activeProjectId) {
      socket.emit("join_project", activeProjectId);
      prevProjectIdRef.current = activeProjectId;
    } else {
      prevProjectIdRef.current = null;
    }
  }, [socket, activeProjectId]);

  // Local helper to reward XP instantly in UI
  const addXP = (amount: number) => {
    setXp((prevXP) => {
      const newXP = prevXP + amount;
      const newLvl = Math.floor(Math.sqrt(newXP / 50)) + 1;
      if (newLvl > level) {
        setLevel(newLvl);
      }
      return newXP;
    });
  };

  const activePod = pods.find((p) => p.id === activePodId) || null;
  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  // GOAL MODE OPERATIONS
  const createPod = async (podData: any) => {
    const result = await podsService.createPod(podData);
    if (result) {
      addXP(25);
      await refreshData();
      setActivePodId(result.id);
    }
  };

  const joinPod = async (inviteCode: string): Promise<boolean> => {
    const result = await podsService.joinPod(inviteCode);
    if (result && !result.error) {
      addXP(15);
      await refreshData();
      setActivePodId(result.id);
      return true;
    }
    return false;
  };

  const deletePod = async (podId: string) => {
    const result = await podsService.deletePod(podId);
    if (result) {
      setPods((prev) => prev.filter((p) => p.id !== podId));
      setActivePodId((prevActive) => (prevActive === podId ? null : prevActive));
      await refreshData();
    }
  };

  const checkInGoal = async (podId: string, goalId: string, mood: string, note: string) => {
    const result = await podsService.checkIn(podId, goalId, { mood, note });
    if (result) {
      addXP(10);
      await refreshData();
    }
  };

  const createGoal = async (podId: string, goalData: any) => {
    const result = await podsService.createGoal(podId, goalData);
    if (result) {
      addXP(10);
      await refreshData();
    }
  };

  const removeGoal = async (podId: string, goalId: string) => {
    const result = await podsService.deleteGoal(podId, goalId);
    if (result) {
      await refreshData();
    }
  };

  const nudgeMember = async (podId: string, memberName: string) => {
    const result = await podsService.nudgeMember(podId, memberName);
    if (result) {
      alert(`Social Nudge sent successfully to ${memberName}! 🔔`);
      await refreshData();
    }
  };

  const removeMember = async (podId: string, memberId: string) => {
    const result = await podsService.removeMember(podId, memberId);
    if (result) {
      await refreshData();
    }
  };

  const startStreakRescue = async (podId: string) => {
    const result = await podsService.startRescue(podId);
    if (result) {
      addXP(20);
      await refreshData();
    }
  };

  const sendPodChatMessage = async (podId: string, text: string) => {
    const result = await podsService.postChatMessage(podId, text);
    if (result) {
      setPods((prev) => prev.map((p) => (p.id === podId ? result : p)));
    }
  };

  // PROJECT MODE OPERATIONS
  const createProject = async (projData: any) => {
    const result = await projectsService.createProject(projData);
    if (result) {
      addXP(40);
      setProjects((prev) => [...prev, result]);
      setActiveProjectId(result.id);
    }
  };

  const joinProject = async (inviteCode: string): Promise<boolean> => {
    const result = await projectsService.joinProject(inviteCode);
    if (result && !result.error) {
      addXP(20);
      setProjects((prev) => {
        const exists = prev.some(p => p.id === result.id);
        if (exists) return prev.map(p => p.id === result.id ? result : p);
        return [...prev, result];
      });
      setActiveProjectId(result.id);
      return true;
    }
    return false;
  };

  const addTaskToProject = async (projectId: string, task: any) => {
    const result = await projectsService.addTaskToProject(projectId, task);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const updateTaskStatus = async (projectId: string, taskId: string, newStatus: Task["status"]) => {
    const result = await projectsService.updateTaskStatus(projectId, taskId, newStatus);
    if (result) {
      const oldProj = projects.find(p => p.id === projectId);
      const task = oldProj?.tasks.find(t => t.id === taskId);
      if (task && task.status !== "Done" && newStatus === "Done") {
        addXP(task.xpReward || 20);
      }
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const updateTaskChecklist = async (projectId: string, taskId: string, checklistIndex: number, completed: boolean) => {
    const result = await projectsService.updateTaskChecklist(projectId, taskId, checklistIndex, completed);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const addChecklistSubtask = async (projectId: string, taskId: string, item: string) => {
    const result = await projectsService.addChecklistSubtask(projectId, taskId, item);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const addTaskComment = async (projectId: string, taskId: string, text: string) => {
    const result = await projectsService.addTaskComment(projectId, taskId, text);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const runAITaskBreakdown = async (projectId: string, promptText: string) => {
    const result = await projectsService.runAITaskBreakdown(projectId, promptText);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const applyAITaskRecommendations = async (projectId: string) => {
    const result = await projectsService.applyAITaskRecommendations(projectId);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const planSprintWithAI = async (projectId: string) => {
    const result = await projectsService.planSprintWithAI(projectId);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  const triggerMilestoneCheck = async (projectId: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (proj) {
      alert(`Milestones checked. Project progress is currently at ${proj.progress}%.`);
    }
  };

  const sendProjectChatMessage = async (projectId: string, text: string) => {
    const result = await projectsService.postProjectChatMessage(projectId, text);
    if (result) {
      setProjects((prev) => prev.map((p) => p.id === projectId ? result : p));
    }
  };

  // NOTIFICATION OPERATIONS
  const markNotificationRead = async (id: string) => {
    const result = await notificationsService.markAsRead(id);
    if (result) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    }
  };

  const markAllNotificationsRead = async () => {
    const result = await notificationsService.markAllRead();
    if (result) {
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    }
  };

  return (
    <GoalPodContext.Provider
      value={{
        socket,
        mode,
        setMode,
        user,
        xp,
        level,
        addXP,
        pods,
        activePodId,
        setActivePodId,
        activePod,
        createPod,
        joinPod,
        deletePod,
        createGoal,
        removeGoal,
        checkInGoal,
        nudgeMember,
        removeMember,
        startStreakRescue,
        sendPodChatMessage,
        projects,
        activeProjectId,
        setActiveProjectId,
        activeProject,
        createProject,
        joinProject,
        addTaskToProject,
        updateTaskStatus,
        updateTaskChecklist,
        addChecklistSubtask,
        addTaskComment,
        runAITaskBreakdown,
        applyAITaskRecommendations,
        planSprintWithAI,
        triggerMilestoneCheck,
        sendProjectChatMessage,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        weeklyChallenge,
        weeklyReflection,
        setWeeklyChallenge,
        setWeeklyReflection,
        isLoading,
        refreshData
      }}
    >
      {children}
    </GoalPodContext.Provider>
  );
}

export function useGoalPod() {
  const context = useContext(GoalPodContext);
  if (!context) {
    throw new Error("useGoalPod must be used within a GoalPodProvider");
  }
  return context;
}
