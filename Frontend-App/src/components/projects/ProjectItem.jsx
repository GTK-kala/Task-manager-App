import Card from "../common/Card";
import Badge from "../common/Badge";
import { FiCheckCircle, FiCalendar, FiTrash2 } from "react-icons/fi";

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

const ProjectItem = ({ project, onDelete }) => {
  const bar = colorBar[project.color] || "bg-accent";

  return (
    <Card className="clay-press group relative overflow-hidden p-5">
      {/* Top color strip */}
      <div className={`absolute inset-x-0 top-0 h-1.5 ${bar}`} />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${bar}`} />
            <h3 className="truncate text-base font-extrabold tracking-tight text-ink">
              {project.name}
            </h3>
          </div>
          <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-muted">
            {project.description || "No description"}
          </p>
        </div>

        <Badge tone={statusTone[project.status]}>
          {statusLabel[project.status]}
        </Badge>
      </div>

      {/* Progress */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="text-muted">Progress</span>
          <span className="text-ink">{project.progress ?? 0}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className={`h-full rounded-full transition-all duration-700 ${bar}`}
            style={{ width: `${project.progress ?? 0}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-muted">
          <span className="flex items-center gap-1">
            <FiCheckCircle className="h-3 w-3" />
            {project.total_tasks ?? 0} tasks
          </span>
          <span className="flex items-center gap-1">
            <FiCalendar className="h-3 w-3" />
            {project.due || "No date"}
          </span>
        </div>

        <button
          onClick={() => onDelete(project.id)}
          aria-label="Delete project"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted
            opacity-0 transition-all duration-200 hover:bg-red-500/10 hover:text-red-500
            focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-accent/50 group-hover:opacity-100"
        >
          <FiTrash2 className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
};

export default ProjectItem;
