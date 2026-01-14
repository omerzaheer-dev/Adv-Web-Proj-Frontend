//

import axiosInstance from "../axios";

export const leaveAPI = {
  applyLeave: async (data) => {
    const response = await axiosInstance.post("/api/v1/leaves", data);
    return response.data;
  },

  getMyLeaves: async () => {
    const response = await axiosInstance.get("/api/v1/leaves/my");
    return response.data;
  },

  getAllLeaves: async (params = {}) => {
    const response = await axiosInstance.get("/api/v1/leaves", { params });
    return response.data;
  },

  approveLeave: async (id) => {
    const response = await axiosInstance.put(`/api/v1/leaves/${id}/approve`);
    return response.data;
  },

  rejectLeave: async (id) => {
    const response = await axiosInstance.put(`/api/v1/leaves/${id}/reject`);
    return response.data;
  },
};
