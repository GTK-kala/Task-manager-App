import toast from "react-hot-toast";
const BASE_URL = import.meta.env.VITE_API_URL;

export const GetProjects = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/projects/getAll?userId=${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      },
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    throw error;
  }
};

export const CreateProject = async (projectData) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/projects/create?userId=${projectData.userId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(projectData),
      },
    );
    if (!response.ok) {
      toast.error("Error creating project");
    } else {
      toast.success("Project created successfully");
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.error("Error creating project:", error);
    throw error;
  }
};

export const UpdateProject = async (projectId, updatedData) => {
  try {
    const response = await fetch(
      `${BASE_URL}/api/projects/update/${projectId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      },
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating project:", error);
    throw error;
  }
};

export const DeleteProject = async (projectId) => {
  // try {
  //   const response = await fetch(
  //     `${BASE_URL}/api/projects/delete/${projectId}`,
  //     {
  //       method: "DELETE",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     },
  //   );
  //   const data = await response.json();
  //   return data;
  // } catch (error) {
  //   console.error("Error deleting project:", error);
  //   throw error;
  // }
};
