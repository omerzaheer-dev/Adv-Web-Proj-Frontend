// // import axiosInstance from "../axios";

// // export const attendanceAPI = {
// //   checkIn: async () => {
// //     const response = await axiosInstance.post("/api/v1/attendance/checkin");
// //     return response.data;
// //   },

// //   checkOut: async () => {
// //     const response = await axiosInstance.post("/api/v1/attendance/checkout");
// //     return response.data;
// //   },

// //   getMyAttendance: async () => {
// //     const response = await axiosInstance.get("/api/v1/attendance/my");
// //     return response.data;
// //   },

// //   getAllAttendance: async (params) => {
// //     const response = await axiosInstance.get("/api/v1/attendance", { params });
// //     return response.data;
// //   },
// // };

// import axiosInstance from "../axios";

// export const attendanceAPI = {
//   checkIn: async () => {
//     const response = await axiosInstance.post("/api/v1/attendance/checkin");
//     return response.data;
//   },

//   checkOut: async () => {
//     const response = await axiosInstance.post("/api/v1/attendance/checkout");
//     return response.data;
//   },

//   getMyAttendance: async () => {
//     const response = await axiosInstance.get("/api/v1/attendance/my");
//     return response.data;
//   },

//   getAllAttendance: async (params = {}) => {
//     const response = await axiosInstance.get("/api/v1/attendance", { params });
//     return response.data;
//   },
// };

import axiosInstance from "../axios";

export const attendanceAPI = {
  checkIn: async () => {
    const response = await axiosInstance.post("/api/v1/attendance/checkin");
    return response.data;
  },

  checkOut: async () => {
    const response = await axiosInstance.post("/api/v1/attendance/checkout");
    return response.data;
  },

  getMyAttendance: async () => {
    const response = await axiosInstance.get("/api/v1/attendance/my");
    return response.data;
  },

  getAllAttendance: async (params = {}) => {
    const response = await axiosInstance.get("/api/v1/attendance", { params });
    return response.data;
  },
};
