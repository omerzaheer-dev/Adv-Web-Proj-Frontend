// // import axiosInstance from "../axios";

// // export const employeeAPI = {
// //   createEmployee: async (data) => {
// //     const response = await axiosInstance.post("/api/v1/employees", data);
// //     return response.data;
// //   },

// //   getEmployees: async (params) => {
// //     const response = await axiosInstance.get("/api/v1/employees", { params });
// //     return response.data;
// //   },

// //   getEmployeeById: async (id) => {
// //     const response = await axiosInstance.get(`/api/v1/employees/${id}`);
// //     return response.data;
// //   },

// //   updateEmployee: async (id, data) => {
// //     const response = await axiosInstance.put(`/api/v1/employees/${id}`, data);
// //     return response.data;
// //   },

// //   deleteEmployee: async (id) => {
// //     const response = await axiosInstance.delete(`/api/v1/employees/${id}`);
// //     return response.data;
// //   },
// // };
// import axiosInstance from "../axios";

// export const employeeAPI = {
//   createEmployee: async (data) => {
//     const response = await axiosInstance.post("/api/v1/employees", data);
//     return response.data;
//   },

//   getEmployees: async (params = {}) => {
//     const response = await axiosInstance.get("/api/v1/employees", { params });
//     return response.data;
//   },

//   getEmployeeById: async (id) => {
//     const response = await axiosInstance.get(`/api/v1/employees/${id}`);
//     return response.data;
//   },

//   updateEmployee: async (id, data) => {
//     const response = await axiosInstance.put(`/api/v1/employees/${id}`, data);
//     return response.data;
//   },

//   deleteEmployee: async (id) => {
//     const response = await axiosInstance.delete(`/api/v1/employees/${id}`);
//     return response.data;
//   },
// };

import axiosInstance from "../axios";

export const employeeAPI = {
  createEmployee: async (data) => {
    const response = await axiosInstance.post("/api/v1/employees", data);
    return response.data;
  },

  getEmployees: async (params = {}) => {
    const response = await axiosInstance.get("/api/v1/employees", { params });
    return response.data;
  },

  getEmployeeById: async (id) => {
    const response = await axiosInstance.get(`/api/v1/employees/${id}`);
    return response.data;
  },

  updateEmployee: async (id, data) => {
    const response = await axiosInstance.put(`/api/v1/employees/${id}`, data);
    return response.data;
  },

  deleteEmployee: async (id) => {
    const response = await axiosInstance.delete(`/api/v1/employees/${id}`);
    return response.data;
  },
};
