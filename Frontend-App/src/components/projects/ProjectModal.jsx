import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../common/Modal";
import Button from "../common/Button";
import { useAuth } from "../../context/AuthContext";
import { CreateProject } from "../../services/projectService";

const fieldClass =
  "clay-inset w-full px-4 py-3 text-sm font-medium text-ink outline-none " +
  "placeholder:text-muted focus-visible:ring-2 focus-visible:ring-accent/40";

const COLORS = [
  { key: "accent", label: "Blue", swatch: "bg-accent" },
  { key: "emerald", label: "Green", swatch: "bg-emerald-500" },
  { key: "amber", label: "Amber", swatch: "bg-amber-500" },
  { key: "violet", label: "Violet", swatch: "bg-violet-500" },
  { key: "rose", label: "Rose", swatch: "bg-rose-500" },
  { key: "cyan", label: "Cyan", swatch: "bg-cyan-500" },
];

const STATUSES = [
  { key: "active", label: "Active" },
  { key: "on_hold", label: "Hold" },
  { key: "completed", label: "Completed" },
];

const ProjectModal = ({ open, onClose, onCreate }) => {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("accent");
  const [status, setStatus] = useState("active");
  const [due, setDue] = useState("");

  const reset = () => {
    setName("");
    setDescription("");
    setColor("accent");
    setStatus("active");
    setDue("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      name: name.trim(),
      description: description.trim(),
      status,
      due: due || "No date",
      color,
    };

    try {
      onCreate(payload);
      const project = await CreateProject({ userId: user?.id, ...payload });
      if (project.message) {
        toast.success("Project created successfully!");
      }
    } catch (error) {
      toast.error("Failed to create project.");
      console.error("Error creating project:", error);
    } finally {
      reset();
      onClose();
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="New project"
      subtitle="Group related tasks under a single workspace"
      footer={
        <div className="flex gap-3">
          <Button variant="soft" className="flex-1" onClick={handleClose}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSubmit}>
            Create project
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-xs font-bold text-muted">
            Project name
          </label>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mobile App"
            className={fieldClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-muted">
            Description
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What is this project about?"
            className={`${fieldClass} resize-none`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-bold text-muted">
              Status
            </label>
            <div className="flex gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setStatus(s.key)}
                  className={`flex-1 rounded-xl px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
                    status === s.key
                      ? "clay-accent"
                      : "clay-sm clay-press text-muted hover:text-ink"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-muted">
              Due date
            </label>
            <input
              type="date"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold text-muted">
            Color
          </label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-label={c.label}
                onClick={() => setColor(c.key)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 ${
                  color === c.key
                    ? "clay-accent scale-105"
                    : "clay-sm clay-press"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full ${c.swatch} ${
                    color === c.key ? "ring-2 ring-white/70" : ""
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectModal;
