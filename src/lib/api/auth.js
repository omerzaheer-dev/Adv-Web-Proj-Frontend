// // import axiosInstance from "@/utils/axiosInstance";

// // export const authAPI = {
// //   register: async (userData) => {
// //     const response = await axiosInstance.post(
// //       "/api/v1/users/register",
// //       userData
// //     );
// //     return response.data;
// //   },

// //   login: async (credentials) => {
// //     const response = await axiosInstance.post(
// //       "/api/v1/users/login",
// //       credentials
// //     );
// //     return response.data;
// //   },

// //   logout: async () => {
// //     const response = await axiosInstance.post("/api/v1/users/logout");
// //     return response.data;
// //   },

// //   getUserDetails: async () => {
// //     const response = await axiosInstance.get("/api/v1/users/user-details");
// //     return response.data;
// //   },
// // };

// import axiosInstance from "../axios";

// export const authAPI = {
//   register: async (userData) => {
//     const response = await axiosInstance.post(
//       "/api/v1/users/register",
//       userData
//     );
//     return response.data;
//   },

//   login: async (credentials) => {
//     const response = await axiosInstance.post(
//       "/api/v1/users/login",
//       credentials
//     );
//     return response.data;
//   },

//   logout: async () => {
//     const response = await axiosInstance.get("/api/v1/users/logout");
//     return response.data;
//   },

//   getUserDetails: async () => {
//     const response = await axiosInstance.get("/api/v1/users/userdetails");
//     return response.data;
//   },
// };

import axiosInstance from "../axios";

export const authAPI = {
  register: async (userData) => {
    const response = await axiosInstance.post(
      "/api/v1/users/register",
      userData
    );
    return response.data;
  },

  login: async (credentials) => {
    const response = await axiosInstance.post(
      "/api/v1/users/login",
      credentials
    );
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.get("/api/v1/users/logout");
    return response.data;
  },

  getUserDetails: async () => {
    const response = await axiosInstance.get("/api/v1/users/userdetails");
    return response.data;
  },
};
