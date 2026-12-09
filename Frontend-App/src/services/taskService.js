const BASE_URL = import.meta.env.VITE_API_URL;

export const GetTasks = async (id) => {
  console.log(id);
  try {
    const response = await fetch(`${BASE_URL}/tasks?userId=${id}`, {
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
