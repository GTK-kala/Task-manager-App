import { useEffect, useMemo, useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiInbox,
  FiChevronDown,
} from "react-icons/fi";
import toast from "react-hot-toast";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import TaskItem from "../../components/tasks/TaskItem";
import TaskModal from "../../components/tasks/TaskModal";
import { useAuth } from "../../context/AuthContext";
import { GetTasks } from "../../services/taskService";
import { GetProjects } from "../../services/projectService";

/* ---------------- helpers ---------------- */

const STATUS_FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

const PRIORITY_FILTERS = [
  { key: "all", label: "All priorities" },
  { key: "high", label: "High" },
  { key: "medium", label: "Medium" },
  { key: "low", label: "Low" },
];

// Normalizes the API shape into what <TaskItem /> expects.
// Handles both `done` and `completed_at`, and resolves the project name.
const normalizeTask = (t) => ({
  id: t.id,
  title: t.title ?? "",
  name: t.name ?? t.project?.name ?? t.project_name ?? "Unknown",
  due: t.due ?? t.due_date ?? "No date",
  priority: t.priority ?? "medium",
  done: t.done === true || t.completed_at != null,
  completed_at: t.completed_at ?? null,
  project_id: t.project_id ?? t.project?.id ?? null,
});

const StatCard = ({ Icon, label, value, accent }) => (
  <Card className="clay-press min-w-0 p-4 sm:p-5">
    <div
      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
        accent ? "clay-accent" : "clay-inset"
      }`}
    >
      <Icon className={`h-[18px] w-[18px] ${accent ? "" : "text-accent"}`} />
    </div>
    <p className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">
      {value}
    </p>
    <p className="mt-0.5 text-xs font-semibold text-muted">{label}</p>
  </Card>
);

/* ---------------- page ---------------- */

const Tasks = () => {
  const { user, isAuthLoading } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");

  /* ---- load ---- */
  useEffect(() => {
    if (isAuthLoading || !user?.id) return;

    let cancelled = false;
    (async () => {
      try {
        const [tasksRes, projectsRes] = await Promise.all([
          GetTasks(user.id),
          GetProjects(user.id),
        ]);
        if (cancelled) return;

        setTasks((tasksRes?.tasks || []).map(normalizeTask));
        setProjects(projectsRes?.projects || []);
      } catch (err) {
        console.error("Failed to load tasks:", err);
        toast.error("Couldn't load your tasks");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user?.id, isAuthLoading]);

  /* ---- derived data ---- */
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.done).length;
    const active = total - completed;
    const highPriority = tasks.filter(
      (t) => !t.done && t.priority === "high",
    ).length;
    return { total, completed, active, highPriority };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();

    return tasks.filter((t) => {
      if (status === "active" && t.done) return false;
      if (status === "completed" && !t.done) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      if (
        projectFilter !== "all" &&
        String(t.project_id) !== String(projectFilter)
      )
        return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, status, priority, projectFilter, search]);

  const hasActiveFilters =
    search || status !== "all" || priority !== "all" || projectFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setProjectFilter("all");
  };

  /* ---- mutations (optimistic) ---- */
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              done: !t.done,
              completed_at: t.done ? null : new Date().toISOString(),
            }
          : t,
      ),
    );
    // TODO: call UpdateTask(id, { completed_at }) when service is available
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.success("Task deleted");
    // TODO: call DeleteTask(id) when service is available
  };

  const addTask = (taskData) => {
    // <TaskModal /> passes `project: { id, name }` — flatten to task shape
    const normalized = normalizeTask({
      ...taskData,
      name: taskData.project?.name ?? taskData.name,
      project_id: taskData.project?.id ?? taskData.project_id,
      completed_at: null,
      done: false,
    });

    setTasks((prev) => [{ ...normalized, id: Date.now() }, ...prev]);
    toast.success("Task created");
  };

  /* ---- render ---- */
  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent/30 border-t-accent" />
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            Workspace
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Tasks
          </h2>
          <p className="mt-1 text-sm font-medium text-muted">
            {stats.active} active · {stats.completed} completed
            {stats.highPriority > 0 && (
              <>
                {" · "}
                <span className="font-bold text-red-500">
                  {stats.highPriority} high priority
                </span>
              </>
            )}
          </p>
        </div>

        <Button size="lg" onClick={() => setModalOpen(true)}>
          <FiPlus className="h-4 w-4" strokeWidth={2.5} />
          New task
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          Icon={FiInbox}
          label="Total tasks"
          value={stats.total}
          accent
        />
        <StatCard Icon={FiClock} label="Active" value={stats.active} />
        <StatCard
          Icon={FiCheckCircle}
          label="Completed"
          value={stats.completed}
        />
        <StatCard
          Icon={FiAlertCircle}
          label="High priority"
          value={stats.highPriority}
        />
      </div>

      {/* Filters */}
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search */}
          <div className="clay-inset flex flex-1 items-center gap-2 px-3 py-2.5">
            <FiSearch className="h-4 w-4 shrink-0 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-muted"
            />
          </div>

          {/* Status pills */}
          <div className="flex gap-1.5">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setStatus(f.key)}
                className={`rounded-xl px-3 py-2 text-[12px] font-bold transition-all duration-200 ${
                  status === f.key
                    ? "clay-accent"
                    : "text-muted hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Priority select */}
          <div className="relative">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="clay-inset w-full appearance-none px-3 py-2.5 pr-8 text-sm font-semibold text-ink outline-none"
            >
              {PRIORITY_FILTERS.map((f) => (
                <option key={f.key} value={f.key}>
                  {f.key === "all" ? "All priorities" : f.label}
                </option>
              ))}
            </select>
            <FiChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </div>

          {/* Project select */}
          <div className="relative">
            <select
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="clay-inset w-full appearance-none px-3 py-2.5 pr-8 text-sm font-semibold text-ink outline-none"
            >
              <option value="all">All projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <FiChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs font-extrabold text-accent hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      </Card>

      {/* Task list */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-extrabold tracking-tight text-ink">
            {status === "all"
              ? "All tasks"
              : status === "active"
                ? "Active tasks"
                : "Completed tasks"}
          </h3>
          <Badge tone="neutral">{filteredTasks.length}</Badge>
        </div>

        <div className="mt-4 -mx-1 divide-y divide-ink/5">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
              <div className="clay-inset flex h-14 w-14 items-center justify-center rounded-2xl">
                <FiCheckCircle className="h-6 w-6 text-accent" />
              </div>
              <p className="mt-2 text-sm font-bold text-ink">
                {tasks.length === 0 ? "No tasks yet" : "No matching tasks"}
              </p>
              <p className="text-xs text-muted">
                {tasks.length === 0
                  ? "Create your first task to get started."
                  : "Try adjusting your filters or search."}
              </p>

              {tasks.length === 0 ? (
                <Button
                  variant="soft"
                  size="sm"
                  className="mt-3"
                  onClick={() => setModalOpen(true)}
                >
                  <FiPlus className="h-3.5 w-3.5" />
                  New task
                </Button>
              ) : (
                hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-3"
                    onClick={resetFilters}
                  >
                    Clear filters
                  </Button>
                )
              )}
            </div>
          ) : (
            filteredTasks.map((task) => (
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

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={addTask}
      />
    </div>
  );
};

export default Tasks;
