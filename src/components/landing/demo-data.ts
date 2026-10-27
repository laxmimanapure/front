export type RibbonCellStatus = "completed" | "at-risk" | "rescued" | "today" | "upcoming";

export interface RibbonDayData {
  day: number;
  dateLabel: string;
  status: RibbonCellStatus;
  checkedInInitials: string[];
  note?: string;
}

export interface DemoPodMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  checkedInToday: boolean;
  streak: number;
  mood: string;
}

export interface DemoPodGoal {
  id: string;
  title: string;
  category: string;
  frequency: "Daily" | "Weekly";
  completedToday: boolean;
  streak: number;
  completionRate: number;
  membersCompleted: number;
  membersTotal: number;
  recentCheckIn: string;
}

export interface DemoWeeklyBar {
  day: string;
  fullDay: string;
  completedCount: number;
  totalCount: number;
  isToday?: boolean;
}

export interface DemoProjectTask {
  id: string;
  title: string;
  category: "Frontend" | "Backend" | "Database" | "Testing" | "Documentation";
  assignee: string;
  assigneeInitials: string;
  aiRecommended?: boolean;
  aiReason?: string;
  status: "Done" | "In Progress" | "To Do" | "Stalled";
  priority: "High" | "Medium" | "Critical";
  subtasksDone: number;
  subtasksTotal: number;
  dueLabel: string;
  stalledNote?: string;
}

export interface DemoHealthFactor {
  id: string;
  label: string;
  valueLabel: string;
  percentage: number;
  statusLabel: string;
  tone: "healthy" | "stalled";
}

export type ScrollDemoStepId =
  | "ai-assignment"
  | "shared-streak"
  | "streak-rescue"
  | "stalled-detection"
  | "health-score";

export interface ScrollDemoStep {
  id: ScrollDemoStepId;
  stepNum: string;
  featureTag: string;
  headline: string;
  body: string;
}

const MONTH_DATES = [
  "Oct 4", "Oct 5", "Oct 6", "Oct 7", "Oct 8", "Oct 9", "Oct 10",
  "Oct 11", "Oct 12", "Oct 13", "Oct 14", "Oct 15", "Oct 16", "Oct 17",
  "Oct 18", "Oct 19", "Oct 20", "Oct 21", "Oct 22", "Oct 23", "Oct 24",
  "Oct 25", "Oct 26", "Oct 27", "Oct 28", "Oct 29", "Oct 30", "Oct 31",
  "Nov 1", "Nov 2"
];

const TEAM_INITIALS_POOL: string[][] = [
  ["LM", "RK", "PS", "AN"],
  ["LM", "RK", "PS", "AN"],
  ["LM", "RK", "PS"],
  ["LM", "RK", "PS", "AN"],
  ["LM", "PS", "AN"],
  ["LM", "RK", "PS", "AN"],
  ["LM", "RK", "PS", "AN"]
];

export const INITIAL_RIBBON_DAYS: RibbonDayData[] = Array.from({ length: 30 }, (_, idx) => {
  const day = idx + 1;
  const dateLabel = MONTH_DATES[idx] || `Day ${day}`;

  if (day === 19) {
    return {
      day,
      dateLabel,
      status: "at-risk",
      checkedInInitials: ["LM", "PS", "AN"],
      note: "RK missed check-in · Rescue token available (2/3 left)"
    };
  }

  if (day < 23) {
    return {
      day,
      dateLabel,
      status: "completed",
      checkedInInitials: TEAM_INITIALS_POOL[idx % TEAM_INITIALS_POOL.length]
    };
  }

  if (day === 23) {
    return {
      day,
      dateLabel: `${dateLabel} (Today)`,
      status: "today",
      checkedInInitials: ["LM", "RK", "PS"],
      note: "3 of 4 teammates checked in today"
    };
  }

  return {
    day,
    dateLabel,
    status: "upcoming",
    checkedInInitials: []
  };
});

export const DEMO_FRIENDS_POD = {
  name: "Morning Momentum Pod",
  category: "Fitness & Code · 2 Members",
  sharedStreak: "7 days",
  consistency: "85% this week",
  rescueTokens: "2 remaining",
  podHealth: "Looking good",
  members: [
    { id: "m-1", name: "Alex", initials: "AL", role: "Pod Mate", checkedIn: true, time: "7:30 AM" },
    { id: "m-2", name: "Sam", initials: "SM", role: "You", checkedIn: false, time: null }
  ],
  mainGoal: {
    id: "g-main",
    title: "30-Day Fitness Challenge",
    description: "Go to the gym for 1 hour every day.",
    frequency: "Daily",
    streak: "7 days",
    targetDays: 30,
    currentDay: 7,
    memberProgress: [
      { name: "Alex", status: "Today's goal completed ✓", checkedIn: true, note: "Checked in at 7:30 AM" },
      { name: "Sam", status: "Check-in pending", checkedIn: false, note: "Ready for your daily check-in" }
    ],
    activityMessage: "Alex checked in today. Keep the streak going!"
  },
  secondaryGoal: {
    id: "g-secondary",
    title: "LeetCode Together",
    description: "Daily target: 5 questions",
    alexProgress: { done: 5, total: 5 },
    samProgress: { done: 3, total: 5 }
  }
};

export const DEMO_POD_INFO = {
  name: "Algorithms & Distributed Systems Pod",
  category: "Computer Science · 4/8 Members",
  sharedStreak: 23,
  healthScore: 94,
  rescueTokensRemaining: 2,
  rescueTokensTotal: 3,
  weeklyConsistency: 92,
  totalCheckInsThisWeek: 26
};

export const DEMO_POD_MEMBERS: DemoPodMember[] = [
  { id: "m-1", name: "Laxmi M.", initials: "LM", role: "Pod Lead", checkedInToday: true, streak: 23, mood: "Focused 🎯" },
  { id: "m-2", name: "Rahul K.", initials: "RK", role: "Member", checkedInToday: true, streak: 23, mood: "Building ⚡" },
  { id: "m-3", name: "Priya S.", initials: "PS", role: "Member", checkedInToday: true, streak: 23, mood: "Steady 🌿" },
  { id: "m-4", name: "Aman N.", initials: "AN", role: "Member", checkedInToday: true, streak: 23, mood: "Optimizing 🚀" }
];

export const DEMO_POD_GOALS: DemoPodGoal[] = [
  {
    id: "g-1",
    title: "Solve & review 2 distributed consensus algorithms (Raft / Paxos)",
    category: "Distributed Systems",
    frequency: "Daily",
    completedToday: true,
    streak: 23,
    completionRate: 96,
    membersCompleted: 4,
    membersTotal: 4,
    recentCheckIn: "All 4 members checked in today"
  },
  {
    id: "g-2",
    title: "Read & annotate 1 peer-reviewed research paper + post reflection notes",
    category: "System Architecture",
    frequency: "Daily",
    completedToday: true,
    streak: 21,
    completionRate: 88,
    membersCompleted: 3,
    membersTotal: 4,
    recentCheckIn: "Priya S. posted reflection: 'Leader election heartbeat timeouts'"
  },
  {
    id: "g-3",
    title: "Weekly collaborative code review & mock interview problem session",
    category: "Peer Accountability",
    frequency: "Weekly",
    completedToday: true,
    streak: 8,
    completionRate: 100,
    membersCompleted: 4,
    membersTotal: 4,
    recentCheckIn: "Completed for Sprint 2 · Pod critique logged"
  }
];

export const DEMO_WEEKLY_BARS: DemoWeeklyBar[] = [
  { day: "Mon", fullDay: "Monday", completedCount: 4, totalCount: 4 },
  { day: "Tue", fullDay: "Tuesday", completedCount: 4, totalCount: 4 },
  { day: "Wed", fullDay: "Wednesday", completedCount: 3, totalCount: 4 },
  { day: "Thu", fullDay: "Thursday", completedCount: 4, totalCount: 4 },
  { day: "Fri", fullDay: "Friday", completedCount: 4, totalCount: 4 },
  { day: "Sat", fullDay: "Saturday", completedCount: 3, totalCount: 4 },
  { day: "Sun", fullDay: "Sunday (Today)", completedCount: 4, totalCount: 4, isToday: true }
];

export interface DemoCleanTask {
  id: string;
  title: string;
  assignee: string;
  assigneeInitials: string;
  status: "Done" | "In progress" | "Needs attention";
  note?: string;
}

export const DEMO_CLEAN_PROJECT = {
  name: "Distributed Systems Project",
  sprint: "Sprint 2 · 4 team members",
  summary: {
    healthLabel: "Healthy · 86/100",
    sprintProgress: "9/12 tasks",
    teamStreak: "23 days"
  },
  aiSuggestion: {
    title: "AI TASK SUGGESTION",
    body: "Rahul is a good match for authentication tasks based on his backend expertise."
  },
  tasks: [
    {
      id: "t-1",
      title: "Design the database schema",
      assignee: "Priya",
      assigneeInitials: "PS",
      status: "Done" as const
    },
    {
      id: "t-2",
      title: "Build the authentication flow",
      assignee: "Rahul",
      assigneeInitials: "RK",
      status: "In progress" as const
    },
    {
      id: "t-3",
      title: "Review API performance",
      assignee: "Laxmi",
      assigneeInitials: "LM",
      status: "Needs attention" as const,
      note: "No activity for 48 hours"
    }
  ]
};

export const DEMO_PROJECT_TASKS: DemoProjectTask[] = [
  {
    id: "pt-1",
    title: "Synthesize peer-reviewed literature matrix & citations",
    category: "Documentation",
    assignee: "Priya S.",
    assigneeInitials: "PS",
    aiRecommended: true,
    aiReason: "AI assigned · Documentation & schema specialization",
    status: "Stalled",
    priority: "Critical",
    subtasksDone: 1,
    subtasksTotal: 4,
    dueLabel: "48h inactive",
    stalledNote: "Stalled · Blocks 3 downstream sprint tasks"
  },
  {
    id: "pt-2",
    title: "Implement JWT session guard & token refresh route",
    category: "Backend",
    assignee: "Rahul K.",
    assigneeInitials: "RK",
    aiRecommended: true,
    aiReason: "AI assigned · Backend routing match",
    status: "Done",
    priority: "High",
    subtasksDone: 3,
    subtasksTotal: 3,
    dueLabel: "Completed"
  },
  {
    id: "pt-3",
    title: "Build accessible telemetry table & keyboard filters",
    category: "Frontend",
    assignee: "Laxmi M.",
    assigneeInitials: "LM",
    aiRecommended: true,
    aiReason: "AI assigned · Frontend UI & accessibility match",
    status: "In Progress",
    priority: "High",
    subtasksDone: 3,
    subtasksTotal: 4,
    dueLabel: "Due tomorrow"
  },
  {
    id: "pt-4",
    title: "Configure compound MongoDB index on daily check-ins",
    category: "Database",
    assignee: "Aman N.",
    assigneeInitials: "AN",
    aiRecommended: false,
    status: "Done",
    priority: "Medium",
    subtasksDone: 2,
    subtasksTotal: 2,
    dueLabel: "Completed"
  }
];

export const DEMO_HEALTH_FACTORS: DemoHealthFactor[] = [
  {
    id: "hf-completion",
    label: "Tasks completed in sprint",
    valueLabel: "9 of 12 done (75%)",
    percentage: 75,
    statusLabel: "On track",
    tone: "healthy"
  },
  {
    id: "hf-stalled",
    label: "Stalled or overdue tasks",
    valueLabel: "1 task inactive > 32h",
    percentage: 84,
    statusLabel: "1 flagged",
    tone: "stalled"
  },
  {
    id: "hf-capacity",
    label: "Sprint capacity & standup sync",
    valueLabel: "34h load / 48h capacity (71%)",
    percentage: 92,
    statusLabel: "Balanced",
    tone: "healthy"
  }
];

export const SCROLL_DEMO_STEPS: ScrollDemoStep[] = [
  {
    id: "ai-assignment",
    stepNum: "01",
    featureTag: "AI TASK ASSIGNMENT",
    headline: "AI breaks the goal down.",
    body: "Big goal? AI helps break it into manageable tasks and suggests who should take them on."
  },
  {
    id: "shared-streak",
    stepNum: "02",
    featureTag: "SHARED TEAM STREAK",
    headline: "One streak, whole team.",
    body: "Small daily check-ins. One streak the whole team builds together."
  },
  {
    id: "streak-rescue",
    stepNum: "03",
    featureTag: "STREAK RESCUE",
    headline: "A missed day isn't the end.",
    body: "Missed a day? Use a rescue token to protect your team's streak."
  },
  {
    id: "stalled-detection",
    stepNum: "04",
    featureTag: "STALLED TASK DETECTION",
    headline: "Spot tasks early.",
    body: "Spot tasks that need attention before they slow everyone down."
  },
  {
    id: "health-score",
    stepNum: "05",
    featureTag: "PROJECT HEALTH SCORE",
    headline: "Health you can read at a glance.",
    body: "One clean score so you know if your sprint is healthy before deadlines hit."
  }
];

export const AI_COACH_BASIS_ITEMS = [
  {
    label: "COMPLETED THIS WEEK",
    value: "9 of 12 sprint tasks · 86% check-in rate"
  },
  {
    label: "STALLED TASKS",
    value: "2 tasks unmoved (Literature review blocks 3 subtasks)"
  },
  {
    label: "STREAK STATUS",
    value: "Day 23 shared streak · 2 of 3 rescue tokens remaining"
  }
];

export const HOW_IT_STARTS_STEPS = [
  {
    num: "01",
    title: "Pick a mode",
    description: "Choose Goal Mode to build shared habits and collective streaks within a Pod, or Project Mode to plan and execute multi-sprint deliverables together."
  },
  {
    num: "02",
    title: "Bring your team",
    description: "Share a private invite code to form a Pod of up to 8 peers or add collaborators to your project board so everyone stays in sync."
  },
  {
    num: "03",
    title: "Keep the thread unbroken",
    description: "Check in daily, hit shared milestones, deploy a Rescue Token when life happens, and let the AI Coach point out what needs attention next."
  }
];
