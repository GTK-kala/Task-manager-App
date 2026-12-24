import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useMemo, useState } from "react";
import ProjectItem from "../../components/projects/ProjectItem";
import ProjectModal from "../../components/projects/ProjectModal";
import { GetProjects, DeleteProject } from "../../services/projectService";
import { FiPlus, FiFolder, FiCheckCircle, FiPauseCircle } from "react-icons/fi";

// const INITIAL_PROJECTS = [
//   {
//     id: 1,
//     name: "Mobile App",
//     description: "iOS and Android app redesign with new onboarding.",
//     color: "accent",
//     status: "active",
//     due: "Sep 30",
//     progress: 64,
//     tasks: 8,
//   },
//   {
//     id: 2,
//     name: "Marketing",
//     description: "Q3 campaign, content calendar, and paid ads.",
//     color: "amber",
//     status: "active",
//     due: "Sep 22",
//     progress: 42,
//     tasks: 12,
//   },
//   {
//     id: 3,
//     name: "Engineering",
//     description: "API v2 migration, performance and bug fixes.",
//     color: "violet",
//     status: "active",
//     due: "Oct 12",
//     progress: 78,
//     tasks: 15,
//   },
//   {
//     id: 4,
//     name: "Design",
//     description: "Design system tokens and component library.",
//     color: "emerald",
//     status: "completed",
//     due: "Sep 5",
//     progress: 100,
//     tasks: 10,
//   },
//   {
//     id: 5,
//     name: "Docs",
//     description: "Release notes, onboarding guides and API docs.",
//     color: "cyan",
//     status: "on_hold",
//     due: "Oct 20",
//     progress: 25,
//     tasks: 6,
//   },
// ];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "on_hold", label: "On hold" },
  { key: "completed", label: "Completed" },
];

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

const Projects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);

  const completed = projects.filter((p) => p.status === "completed").length;
  const active = projects.filter((p) => p.status === "active").length;
  const onHold = projects.filter((p) => p.status === "on_hold").length;

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.status === filter);
  }, [projects, filter]);

  const addProject = (project) =>
    setProjects((prev) => [
      { ...project, id: Date.now(), progress: 0, tasks: 0 },
      ...prev,
    ]);

  const deleteProject = async (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    try {
      await DeleteProject(id);
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const GetProjectData = async (id) => {
      const projects = await GetProjects(id);
      setProjects(projects?.projects);
    };

    GetProjectData(user?.id);
  }, []);

  return (
    <div className="animate-fade-up space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            Workspace
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Projects
          </h2>
          <p className="mt-1 text-sm font-medium text-muted">
            {user?.name?.split(" ")[0] || "You"} have{" "}
            <span className="font-bold text-accent">{active} active</span>{" "}
            project{active === 1 ? "" : "s"} in flight.
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => setModalOpen(true)}
          className="shrink-0"
        >
          <FiPlus className="h-4 w-4" strokeWidth={2.5} />
          New project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          Icon={FiFolder}
          label="Total projects"
          value={projects.length}
          hint="All time"
          accent
        />
        <StatCard
          Icon={FiCheckCircle}
          label="Active"
          value={active}
          hint="In progress"
        />
        <StatCard
          Icon={FiPauseCircle}
          label="On hold"
          value={onHold}
          hint="Paused"
        />
        <StatCard
          Icon={FiCheckCircle}
          label="Completed"
          value={completed}
          hint="Shipped"
        />
      </div>

      {/* Projects grid */}
      <Card className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-extrabold tracking-tight text-ink">
            All projects
          </h3>

          <div className="flex flex-wrap gap-1.5">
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

        <div className="mt-5">
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
              <div className="clay-inset flex h-14 w-14 items-center justify-center rounded-2xl">
                <FiFolder className="h-6 w-6 text-accent" />
              </div>
              <p className="mt-2 text-sm font-bold text-ink">
                No projects here
              </p>
              <p className="text-xs text-muted">
                Create a project to start organizing your tasks.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectItem
                  key={project.id}
                  project={project}
                  onDelete={deleteProject}
                />
              ))}
            </div>
          )}
        </div>
      </Card>

      <ProjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={addProject}
      />
    </div>
  );
};

export default Projects;
