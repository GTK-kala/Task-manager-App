import toast from "react-hot-toast";
const BASE_URL = import.meta.env.VITE_API_URL;

export const GetTasks = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/api/tasks/getAll?userId=${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
};

export const CreateTask = async (taskData) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/tasks/create?userId=${taskData.userId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
        credentials: "include",
      },
    );
    if (!response.ok) {
      toast.error("Error creating task");
    } else {
      toast.success("Task created successfully");
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
};

export const UpdateTask = async (taskId, updatedData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/tasks/update/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(updatedData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
};

export const DeleteTask = async (taskId) => {
  try {
    const response = await fetch(`${BASE_URL}/api/tasks/delete/${taskId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};
