import toast from "react-hot-toast";
const BASE_URL = import.meta.env.VITE_API_URL;

export const GetUser = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/api/users/get?id=${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

export const CreateUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/api/users/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

export const UpdateUserName = async (userId, updatedData) => {
  console.log(userId, updatedData);
  try {
    const response = await fetch(
      `${BASE_URL}/api/users/update/name/${userId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(updatedData),
        credentials: "include",
      },
    );
    if (!response.ok) {
      toast.error("Error updating user");
    } else {
      toast.success("User updated successfully");
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};
export const UpdateUserPassword = async (userId, updatedData) => {
  console.log(userId, updatedData);
  try {
    const response = await fetch(
      `${BASE_URL}/api/users/update/password/${userId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(updatedData),
        credentials: "include",
      },
    );
    if (!response.ok) {
      toast.error("Error updating user");
    } else {
      toast.success("User updated successfully");
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};
