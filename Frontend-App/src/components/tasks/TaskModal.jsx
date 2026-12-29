import Modal from "../common/Modal";
import Button from "../common/Button";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { CreateTask } from "../../services/taskService";
import { GetProjects } from "../../services/projectService";

const fieldClass =
  "clay-inset w-full px-4 py-3 text-sm font-medium text-ink outline-none " +
  "placeholder:text-muted focus-visible:ring-2 focus-visible:ring-accent/40";

const FALLBACK_PROJECTS = [
  { id: "fallback-1", name: "Design" },
  { id: "fallback-2", name: "Engineering" },
  { id: "fallback-3", name: "Marketing" },
  { id: "fallback-4", name: "Docs" },
];

const TaskModal = ({ open, onClose, onCreate }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [project, setProject] = useState({ id: "fallback-1", name: "Design" });
  const [priority, setPriority] = useState("medium");
  const [due, setDue] = useState("");
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);

  const reset = () => {
    setTitle("");
    setProject(projects[0]);
    setPriority("medium");
    setDue("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      onCreate({
        title: title.trim(),
        project,
        priority,
        due: due || "No date",
      });
      await CreateTask({
        userId: user?.id,
        title: title.trim(),
        projectId: project.id,
        priority,
        due: due || null,
      });
    } catch (error) {
      console.error("Error creating task:", error);
    } finally {
      reset();
      onClose();
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  useEffect(() => {
    const userId = user?.id;
    if (!open || !userId) return;

    GetProjects(userId)
      .then((list) => {
        if (Array.isArray(list.projects) && list.projects.length > 0) {
          setProjects(list.projects);
          setProject({ id: list.projects[0].id, name: list.projects[0].name });
        } else {
          setProjects(FALLBACK_PROJECTS);
          setProject(FALLBACK_PROJECTS[0]);
        }
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
        setProjects(FALLBACK_PROJECTS);
        setProject(FALLBACK_PROJECTS[0]);
      });
  }, [open, user?.id]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="New task"
      subtitle="Add a task to your workspace"
      footer={
        <div className="flex gap-3">
          <Button variant="soft" className="flex-1" onClick={handleClose}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSubmit}>
            Create task
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-xs font-bold text-muted">
            Task title
          </label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Design the onboarding flow"
            className={fieldClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-bold text-muted">
              Project
            </label>
            <select
              value={project.id}
              onChange={(e) => {
                const selectedProject = projects.find(
                  (p) => p.id === e.target.value,
                );

                setProject(selectedProject);
              }}
              className={`${fieldClass} appearance-none`}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-muted">
              Due date
            </label>
            <input
              type="datetime-local"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              placeholder="Today, 4:00 PM"
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-muted">
            Priority
          </label>
          <div className="flex gap-2">
            {[
              { key: "low", label: "Low" },
              { key: "medium", label: "Medium" },
              { key: "high", label: "High" },
            ].map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setPriority(p.key)}
                className={`flex-1 rounded-xl px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                  priority === p.key
                    ? "clay-accent"
                    : "clay-sm clay-press text-muted hover:text-ink"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default TaskModal;
