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
