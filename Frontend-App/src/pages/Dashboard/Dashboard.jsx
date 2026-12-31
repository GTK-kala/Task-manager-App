import {
  FiPlus,
  FiTrendingUp,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronRight,
  FiFolder,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/common/Button";
import { GetTasks } from "../../services/taskService";
import TaskItem from "../../components/tasks/TaskItem";
import TaskModal from "../../components/tasks/TaskModal";
import { GetProjects } from "../../services/projectService";
import ProgressRing from "../../components/common/ProgressRing";
import ProjectModal from "../../components/projects/ProjectModal";

// const INITIAL_TASKS = [
//   {
//     id: 1,
//     title: "Design the new onboarding flow",
//     project: "Mobile App",
//     due: "Today, 4:00 PM",
//     priority: "high",
//     done: false,
//   },
//   {
//     id: 2,
//     title: "Review Q3 marketing report",
//     project: "Marketing",
//     due: "Today, 6:30 PM",
//     priority: "medium",
//     done: false,
//   },
//   {
//     id: 3,
//     title: "Sync with backend team on API schema",
//     project: "Engineering",
//     due: "Tomorrow",
//     priority: "high",
//     done: false,
//   },
//   {
//     id: 4,
//     title: "Update the design system tokens",
//     project: "Design",
//     due: "Sep 12",
//     priority: "low",
//     done: true,
//   },
//   {
//     id: 5,
//     title: "Write release notes for v2.4",
//     project: "Docs",
//     due: "Sep 14",
//     priority: "medium",
//     done: false,
//   },
//   {
//     id: 6,
//     title: "Fix responsive layout on tablet",
//     project: "Mobile App",
//     due: "Sep 15",
//     priority: "high",
//     done: true,
//   },
// ];

// const INITIAL_PROJECTS = [
//   {
//     id: 1,
//     name: "Mobile App",
//     description: "iOS and Android app redesign.",
//     color: "accent",
//     status: "active",
//     due: "Sep 30",
//     progress: 64,
//     tasks: 8,
//   },
//   {
//     id: 2,
//     name: "Marketing",
//     description: "Q3 campaign and content calendar.",
//     color: "amber",
//     status: "active",
//     due: "Sep 22",
//     progress: 42,
//     tasks: 12,
//   },
//   {
//     id: 3,
//     name: "Engineering",
//     description: "API v2 migration and bug fixes.",
//     color: "violet",
//     status: "active",
//     due: "Oct 12",
//     progress: 78,
//     tasks: 15,
//   },
//   {
//     id: 4,
//     name: "Design",
//     description: "Design system tokens and library.",
//     color: "emerald",
//     status: "completed",
//     due: "Sep 5",
//     progress: 100,
//     tasks: 10,
//   },
// ];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

const UPCOMING = [
  { id: 1, title: "Team standup", time: "09:30", tone: "accent" },
  { id: 2, title: "Design review", time: "11:00", tone: "medium" },
  { id: 3, title: "Client call — Northwind", time: "15:45", tone: "high" },
];

const colorBar = {
  accent: "bg-accent",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  violet: "bg-violet-500",
  rose: "bg-rose-500",
  cyan: "bg-cyan-500",
};

const statusTone = { active: "accent", on_hold: "medium", completed: "low" };
const statusLabel = {
  active: "Active",
  on_hold: "On hold",
  completed: "Completed",
};

const StatCard = ({ Icon, label, value, hint, accent }) => (
  <Card className="clay-press min-w-0 p-4 sm:p-5">
    <div className="flex items-start justify-between">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          accent ? "clay-accent" : "clay-inset"
        }`}
      >
        <Icon className={`h-[18px] w-[18px] ${accent ? "" : "text-accent"}`} />
      </div>
      <span className="text-[11px] font-bold text-muted">{hint}</span>
    </div>
    <p className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">
      {value}
    </p>
    <p className="mt-0.5 text-xs font-semibold text-muted">{label}</p>
  </Card>
);

const MiniProjectCard = ({ project }) => {
  const bar = colorBar[project.color] || "bg-accent";

  return (
    <Link to="/projects" className="block min-w-0">
      <Card className="clay-press relative h-full overflow-hidden p-4">
        <div className={`absolute inset-x-0 top-0 h-1 ${bar}`} />

        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 shrink-0 rounded-full ${bar}`} />
              <p className="truncate text-sm font-extrabold text-ink">
                {project.name}
              </p>
            </div>
            <p className="mt-0.5 truncate text-[11px] font-medium text-muted">
              {project.total_tasks} tasks · {project.due}
            </p>
          </div>
          <Badge tone={statusTone[project.status]}>
            {statusLabel[project.status]}
          </Badge>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-muted">Progress</span>
            <span className="text-ink">{project.progress}%</span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
            <div
              className={`h-full rounded-full transition-all duration-700 ${bar}`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </Card>
    </Link>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("all");
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const CompletedTasks = tasks.filter((t) => t.completed_at != null).length;
  const progress = tasks.length
    ? Math.round((CompletedTasks / tasks.length) * 100)
    : 0;
  const activeProjects = projects.filter((p) => p.status === "active").length;

  const filteredTasks = useMemo(() => {
    if (filter === "active")
      return tasks.filter((t) => t.completed_at === null);
    if (filter === "completed")
      return tasks.filter((t) => t.completed_at != null);
    return tasks;
  }, [tasks, filter]);

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const addTask = (task) =>
    setTasks((prev) => [{ ...task, id: Date.now(), done: false }, ...prev]);

  const addProject = (project) =>
    setProjects((prev) => [
      { ...project, id: Date.now(), progress: 0, tasks: 0 },
      ...prev,
    ]);

  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const previewProjects = projects.slice(0, 3);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const GetUserData = async (id) => {
      const tasks = await GetTasks(id);
      const projects = await GetProjects(id);
      setTasks(tasks?.tasks);
      setProjects(projects?.projects);
    };

    GetUserData(user?.id);
  }, []);

  return (
    <div className="animate-fade-up space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            {today}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {greeting}, {user?.name?.split(" ")[0] || "there"} 👋
          </h2>
          <p className="mt-1 text-sm font-medium text-muted">
            You have{" "}
            <span className="font-bold text-accent">
              {tasks.length - CompletedTasks} tasks
            </span>{" "}
            and{" "}
            <span className="font-bold text-accent">
              {activeProjects} active project{activeProjects === 1 ? "" : "s"}
            </span>{" "}
            in flight.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button
            variant="soft"
            size="lg"
            onClick={() => setProjectModalOpen(true)}
          >
            <FiFolder className="h-4 w-4" />
            New project
          </Button>
          <Button size="lg" onClick={() => setTaskModalOpen(true)}>
            <FiPlus className="h-4 w-4" strokeWidth={2.5} />
            New task
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          Icon={FiTrendingUp}
          label="Total tasks"
          value={tasks.length}
          hint="+12%"
          accent
        />
        <StatCard
          Icon={FiCheckCircle}
          label="Completed"
          value={CompletedTasks}
          hint="+8%"
        />
        <StatCard
          Icon={FiFolder}
          label="Active projects"
          value={activeProjects}
          hint="In progress"
        />
        <StatCard
          Icon={FiAlertCircle}
          label="Overdue"
          value={projects.filter((p) => p.completed_tasks === 0)?.length}
          hint="-3%"
        />
      </div>

      {/* Projects strip */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-extrabold tracking-tight text-ink">
              Your projects
            </h3>
            <p className="mt-0.5 text-xs font-medium text-muted">
              {projects.length} project{projects.length === 1 ? "" : "s"} total
            </p>
          </div>
          <Link
            to="/projects"
            className="flex shrink-0 items-center gap-1 text-xs font-extrabold text-accent hover:underline"
          >
            View all
            <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {previewProjects.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center gap-2 py-10 text-center">
            <div className="clay-inset flex h-14 w-14 items-center justify-center rounded-2xl">
              <FiFolder className="h-6 w-6 text-accent" />
            </div>
            <p className="mt-2 text-sm font-bold text-ink">No projects yet</p>
            <p className="text-xs text-muted">
              Create a project to group your tasks.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {previewProjects.map((project) => (
              <MiniProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </Card>

      {/* Main grid */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-3 lg:gap-5">
        {/* Task list */}
        <Card className="min-w-0 p-4 sm:p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-extrabold tracking-tight text-ink">
              My tasks
            </h3>

            <div className="flex gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-xl px-3 py-1.5 text-[12px] font-bold transition-all duration-200 ${
                    filter === f.key
                      ? "clay-accent"
                      : "text-muted hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 -mx-1 divide-y divide-ink/5">
            {filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
                <div className="clay-inset flex h-14 w-14 items-center justify-center rounded-2xl">
                  <FiCheckCircle className="h-6 w-6 text-accent" />
                </div>
                <p className="mt-2 text-sm font-bold text-ink">
                  Nothing here yet
                </p>
                <p className="text-xs text-muted">
                  Create a task to get started.
                </p>
              </div>
            ) : (
              filteredTasks
                .slice(0, 7)
                .map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))
            )}
          </div>
        </Card>

        {/* Right column */}
        <div className="min-w-0 space-y-4 lg:space-y-5">
          {/* Progress */}
          <Card className="flex flex-col items-center p-6">
            <h3 className="self-start text-base font-extrabold tracking-tight text-ink">
              Today's progress
            </h3>
            <div className="mt-5">
              <ProgressRing value={progress} label="completed" />
            </div>
            <p className="mt-5 text-center text-xs font-medium leading-relaxed text-muted">
              <span className="font-bold text-ink">{CompletedTasks}</span> of{" "}
              <span className="font-bold text-ink">{tasks.length}</span> tasks
              done. You're doing great!
            </p>
          </Card>

          {/* Upcoming */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold tracking-tight text-ink">
                Upcoming
              </h3>
              <button
                aria-label="View all"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {UPCOMING.map((item) => (
                <div
                  key={item.id}
                  className="clay-inset-sm flex items-center gap-3 px-3 py-2.5"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      item.tone === "accent"
                        ? "bg-accent"
                        : item.tone === "high"
                          ? "bg-red-500"
                          : "bg-amber-500"
                    }`}
                  />
                  <p className="min-w-0 flex-1 truncate text-[13px] font-bold text-ink">
                    {item.title}
                  </p>
                  <span className="shrink-0 text-[11px] font-bold text-muted">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <TaskModal
        open={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        onCreate={(taskData) => addTask(taskData)}
      />

      <ProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        onCreate={(projectData) => addProject(projectData)}
      />
    </div>
  );
};

export default Dashboard;
