export const members = [
  { id: "m1", name: "Aarav Shah", role: "Product Designer", color: "from-cyan-400 to-blue-500", initials: "AS", tasksDone: 28, tasksTotal: 34, online: true },
  { id: "m2", name: "Nisha Patel", role: "Frontend Lead", color: "from-fuchsia-400 to-purple-500", initials: "NP", tasksDone: 22, tasksTotal: 30, online: true },
  { id: "m3", name: "Kabir Rao", role: "Backend Engineer", color: "from-amber-400 to-orange-500", initials: "KR", tasksDone: 19, tasksTotal: 26, online: false },
  { id: "m4", name: "Meera Iyer", role: "QA Analyst", color: "from-emerald-400 to-teal-500", initials: "MI", tasksDone: 31, tasksTotal: 35, online: true },
  { id: "m5", name: "Rohit Sen", role: "DevOps", color: "from-rose-400 to-pink-500", initials: "RS", tasksDone: 15, tasksTotal: 22, online: false },
  { id: "m6", name: "Ishita Roy", role: "UX Researcher", color: "from-indigo-400 to-violet-500", initials: "IR", tasksDone: 18, tasksTotal: 24, online: true },
];

export const tasks = [
  { id: "t1", title: "Design onboarding flow", description: "Ship a 3-step onboarding with delightful micro-interactions.", status: "in-progress", priority: "high", tags: ["Design", "UX"], dueDate: "2026-07-12", assignees: ["m1", "m6"], comments: 8, attachments: 3, progress: 62 },
  { id: "t2", title: "Refactor dashboard charts", description: "Consolidate chart components and add responsive tooltips.", status: "todo", priority: "medium", tags: ["Frontend"], dueDate: "2026-07-15", assignees: ["m2"], comments: 4, attachments: 1, progress: 10 },
  { id: "t3", title: "Kanban drag & drop polish", description: "Smooth reorder animations and keyboard accessibility.", status: "review", priority: "high", tags: ["Frontend", "A11y"], dueDate: "2026-07-08", assignees: ["m2", "m1"], comments: 12, attachments: 2, progress: 88 },
  { id: "t4", title: "API rate limiting", description: "Per-user token bucket with Redis backing.", status: "in-progress", priority: "high", tags: ["Backend"], dueDate: "2026-07-10", assignees: ["m3"], comments: 6, attachments: 0, progress: 45 },
  { id: "t5", title: "Bug: calendar overflow on mobile", description: "Fix month grid overflow below 380px.", status: "todo", priority: "low", tags: ["Bug"], dueDate: "2026-07-18", assignees: ["m2"], comments: 2, attachments: 0, progress: 0 },
  { id: "t6", title: "Release v2.3 to production", description: "Blue/green deploy with smoke tests.", status: "done", priority: "high", tags: ["DevOps"], dueDate: "2026-07-04", assignees: ["m5"], comments: 3, attachments: 4, progress: 100 },
  { id: "t7", title: "User research interviews", description: "5 sessions with power users on new board UX.", status: "in-progress", priority: "medium", tags: ["Research"], dueDate: "2026-07-14", assignees: ["m6"], comments: 5, attachments: 2, progress: 55 },
  { id: "t8", title: "QA regression suite", description: "Add coverage for the assignment permissions.", status: "review", priority: "medium", tags: ["QA"], dueDate: "2026-07-09", assignees: ["m4"], comments: 7, attachments: 1, progress: 72 },
  { id: "t9", title: "Dark mode audit", description: "Contrast + focus states across all screens.", status: "done", priority: "low", tags: ["Design"], dueDate: "2026-07-02", assignees: ["m1", "m4"], comments: 9, attachments: 6, progress: 100 },
  { id: "t10", title: "Notifications microservice", description: "Fan-out via webhooks and email digest.", status: "todo", priority: "high", tags: ["Backend"], dueDate: "2026-07-20", assignees: ["m3", "m5"], comments: 1, attachments: 0, progress: 5 },
];

export const weeklyActivity = [
  { day: "Mon", completed: 8, created: 12 },
  { day: "Tue", completed: 12, created: 9 },
  { day: "Wed", completed: 6, created: 14 },
  { day: "Thu", completed: 15, created: 10 },
  { day: "Fri", completed: 18, created: 8 },
  { day: "Sat", completed: 5, created: 4 },
  { day: "Sun", completed: 9, created: 6 },
];

export const productivity = [
  { name: "W1", score: 62 },
  { name: "W2", score: 71 },
  { name: "W3", score: 68 },
  { name: "W4", score: 79 },
  { name: "W5", score: 84 },
  { name: "W6", score: 88 },
  { name: "W7", score: 92 },
];

export const distribution = [
  { name: "Design", value: 24, color: "var(--chart-1)" },
  { name: "Frontend", value: 32, color: "var(--chart-5)" },
  { name: "Backend", value: 18, color: "var(--chart-3)" },
  { name: "QA", value: 14, color: "var(--chart-4)" },
  { name: "DevOps", value: 12, color: "var(--chart-2)" },
];

export const notifications = [
  { id: "n1", text: "Nisha commented on 'Kanban drag & drop polish'", time: "2m", unread: true },
  { id: "n2", text: "Release v2.3 shipped to production", time: "1h", unread: true },
  { id: "n3", text: "Meera moved 'QA regression suite' to Review", time: "3h", unread: false },
  { id: "n4", text: "New team member Ishita joined UX Research", time: "1d", unread: false },
];
