// // // // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // // // import { leaveAPI } from "../api/leave";

// // // // export const applyLeave = createAsyncThunk(
// // // //   "leave/apply",
// // // //   async (data, { rejectWithValue }) => {
// // // //     try {
// // // //       const response = await leaveAPI.applyLeave(data);
// // // //       return response.data;
// // // //     } catch (error) {
// // // //       return rejectWithValue(error.response?.data || error.message);
// // // //     }
// // // //   }
// // // // );

// // // // export const fetchMyLeaves = createAsyncThunk(
// // // //   "leave/fetchMy",
// // // //   async (_, { rejectWithValue }) => {
// // // //     try {
// // // //       const response = await leaveAPI.getMyLeaves();
// // // //       return response.data;
// // // //     } catch (error) {
// // // //       return rejectWithValue(error.response?.data || error.message);
// // // //     }
// // // //   }
// // // // );

// // // // export const approveLeave = createAsyncThunk(
// // // //   "leave/approve",
// // // //   async (id, { rejectWithValue }) => {
// // // //     try {
// // // //       const response = await leaveAPI.approveLeave(id);
// // // //       return response.data;
// // // //     } catch (error) {
// // // //       return rejectWithValue(error.response?.data || error.message);
// // // //     }
// // // //   }
// // // // );

// // // // export const rejectLeave = createAsyncThunk(
// // // //   "leave/reject",
// // // //   async (id, { rejectWithValue }) => {
// // // //     try {
// // // //       const response = await leaveAPI.rejectLeave(id);
// // // //       return response.data;
// // // //     } catch (error) {
// // // //       return rejectWithValue(error.response?.data || error.message);
// // // //     }
// // // //   }
// // // // );

// // // // const leaveSlice = createSlice({
// // // //   name: "leave",
// // // //   initialState: {
// // // //     leaves: [],
// // // //     loading: false,
// // // //     error: null,
// // // //   },
// // // //   reducers: {
// // // //     clearError: (state) => {
// // // //       state.error = null;
// // // //     },
// // // //   },
// // // //   extraReducers: (builder) => {
// // // //     builder
// // // //       .addCase(fetchMyLeaves.fulfilled, (state, action) => {
// // // //         state.leaves = action.payload.leaves;
// // // //       })
// // // //       .addCase(applyLeave.fulfilled, (state, action) => {
// // // //         state.leaves.unshift(action.payload.leave);
// // // //       })
// // // //       .addCase(approveLeave.fulfilled, (state, action) => {
// // // //         const index = state.leaves.findIndex(
// // // //           (l) => l._id === action.payload.leave._id
// // // //         );
// // // //         if (index !== -1) state.leaves[index] = action.payload.leave;
// // // //       })
// // // //       .addCase(rejectLeave.fulfilled, (state, action) => {
// // // //         const index = state.leaves.findIndex(
// // // //           (l) => l._id === action.payload.leave._id
// // // //         );
// // // //         if (index !== -1) state.leaves[index] = action.payload.leave;
// // // //       });
// // // //   },
// // // // });

// // // // export const { clearError } = leaveSlice.actions;
// // // // export default leaveSlice.reducer;

// // // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // // import { leaveAPI } from "../api/leave";

// // // export const applyLeave = createAsyncThunk(
// // //   "leave/apply",
// // //   async (data, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.applyLeave(data);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const fetchMyLeaves = createAsyncThunk(
// // //   "leave/fetchMy",
// // //   async (_, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.getMyLeaves();
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const fetchAllLeaves = createAsyncThunk(
// // //   "leave/fetchAll",
// // //   async (params = {}, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.getAllLeaves(params);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const approveLeave = createAsyncThunk(
// // //   "leave/approve",
// // //   async (id, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.approveLeave(id);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const rejectLeave = createAsyncThunk(
// // //   "leave/reject",
// // //   async (id, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.rejectLeave(id);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // const initialState = {
// // //   leaves: [],
// // //   loading: false,
// // //   error: null,
// // //   success: null,
// // // };

// // // const leaveSlice = createSlice({
// // //   name: "leave",
// // //   initialState,
// // //   reducers: {
// // //     clearError: (state) => {
// // //       state.error = null;
// // //     },
// // //     clearSuccess: (state) => {
// // //       state.success = null;
// // //     },
// // //   },
// // //   extraReducers: (builder) => {
// // //     builder
// // //       // Apply Leave
// // //       .addCase(applyLeave.pending, (state) => {
// // //         state.loading = true;
// // //         state.error = null;
// // //       })
// // //       .addCase(applyLeave.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves.unshift(action.payload.leave);
// // //         state.success = "Leave applied successfully";
// // //       })
// // //       .addCase(applyLeave.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Fetch My Leaves
// // //       .addCase(fetchMyLeaves.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(fetchMyLeaves.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves = action.payload.leaves || [];
// // //       })
// // //       .addCase(fetchMyLeaves.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Fetch All Leaves
// // //       .addCase(fetchAllLeaves.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(fetchAllLeaves.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves = action.payload.leaves || [];
// // //       })
// // //       .addCase(fetchAllLeaves.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Approve Leave
// // //       .addCase(approveLeave.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(approveLeave.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         const index = state.leaves.findIndex(
// // //           (l) => l._id === action.payload.leave._id
// // //         );
// // //         if (index !== -1) {
// // //           state.leaves[index] = action.payload.leave;
// // //         }
// // //         state.success = "Leave approved successfully";
// // //       })
// // //       .addCase(approveLeave.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Reject Leave
// // //       .addCase(rejectLeave.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(rejectLeave.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         const index = state.leaves.findIndex(
// // //           (l) => l._id === action.payload.leave._id
// // //         );
// // //         if (index !== -1) {
// // //           state.leaves[index] = action.payload.leave;
// // //         }
// // //         state.success = "Leave rejected successfully";
// // //       })
// // //       .addCase(rejectLeave.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       });
// // //   },
// // // });

// // // export const { clearError, clearSuccess } = leaveSlice.actions;
// // // export default leaveSlice.reducer;

// // // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // // import { leaveAPI } from "../api/leave";

// // // export const applyLeave = createAsyncThunk(
// // //   "leave/apply",
// // //   async (data, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.applyLeave(data);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const fetchMyLeaves = createAsyncThunk(
// // //   "leave/fetchMy",
// // //   async (_, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.getMyLeaves();
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const fetchAllLeaves = createAsyncThunk(
// // //   "leave/fetchAll",
// // //   async (params = {}, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.getAllLeaves(params);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const approveLeave = createAsyncThunk(
// // //   "leave/approve",
// // //   async (id, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.approveLeave(id);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // export const rejectLeave = createAsyncThunk(
// // //   "leave/reject",
// // //   async (id, { rejectWithValue }) => {
// // //     try {
// // //       const response = await leaveAPI.rejectLeave(id);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(
// // //         error.response?.data || { message: error.message }
// // //       );
// // //     }
// // //   }
// // // );

// // // const leaveSlice = createSlice({
// // //   name: "leave",
// // //   initialState: {
// // //     leaves: [],
// // //     loading: false,
// // //     error: null,
// // //   },
// // //   reducers: {
// // //     clearError: (state) => {
// // //       state.error = null;
// // //     },
// // //   },
// // //   extraReducers: (builder) => {
// // //     builder
// // //       // Fetch My Leaves
// // //       .addCase(fetchMyLeaves.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(fetchMyLeaves.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves = action.payload.leaves || [];
// // //       })
// // //       .addCase(fetchMyLeaves.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Fetch All Leaves
// // //       .addCase(fetchAllLeaves.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(fetchAllLeaves.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves = action.payload.leaves || [];
// // //       })
// // //       .addCase(fetchAllLeaves.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Apply Leave
// // //       .addCase(applyLeave.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(applyLeave.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.leaves.unshift(action.payload.leave);
// // //       })
// // //       .addCase(applyLeave.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       // Approve Leave
// // //       .addCase(approveLeave.fulfilled, (state, action) => {
// // //         const index = state.leaves.findIndex(
// // //           (l) => l._id === action.payload.leave._id
// // //         );
// // //         if (index !== -1) {
// // //           state.leaves[index] = action.payload.leave;
// // //         }
// // //       })
// // //       // Reject Leave
// // //       .addCase(rejectLeave.fulfilled, (state, action) => {
// // //         const index = state.leaves.findIndex(
// // //           (l) => l._id === action.payload.leave._id
// // //         );
// // //         if (index !== -1) {
// // //           state.leaves[index] = action.payload.leave;
// // //         }
// // //       });
// // //   },
// // // });

// // // export const { clearError } = leaveSlice.actions;
// // // export default leaveSlice.reducer;

// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import { leaveAPI } from "../api/leave";

// // export const applyLeave = createAsyncThunk(
// //   "leave/apply",
// //   async (data, { rejectWithValue }) => {
// //     try {
// //       const response = await leaveAPI.applyLeave(data);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const fetchMyLeaves = createAsyncThunk(
// //   "leave/fetchMy",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       const response = await leaveAPI.getMyLeaves();
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const fetchAllLeaves = createAsyncThunk(
// //   "leave/fetchAll",
// //   async (params = {}, { rejectWithValue }) => {
// //     try {
// //       const response = await leaveAPI.getAllLeaves(params);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const approveLeave = createAsyncThunk(
// //   "leave/approve",
// //   async (id, { rejectWithValue }) => {
// //     try {
// //       const response = await leaveAPI.approveLeave(id);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const rejectLeave = createAsyncThunk(
// //   "leave/reject",
// //   async (id, { rejectWithValue }) => {
// //     try {
// //       const response = await leaveAPI.rejectLeave(id);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // const leaveSlice = createSlice({
// //   name: "leave",
// //   initialState: {
// //     leaves: [],
// //     loading: false,
// //     error: null,
// //     success: null, // Add success state
// //   },
// //   reducers: {
// //     clearError: (state) => {
// //       state.error = null;
// //     },
// //     clearSuccess: (state) => {
// //       // Add clearSuccess reducer
// //       state.success = null;
// //     },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       // Fetch My Leaves
// //       .addCase(fetchMyLeaves.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //       })
// //       .addCase(fetchMyLeaves.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.leaves = action.payload.leaves || [];
// //       })
// //       .addCase(fetchMyLeaves.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Fetch All Leaves
// //       .addCase(fetchAllLeaves.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //       })
// //       .addCase(fetchAllLeaves.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.leaves = action.payload.leaves || [];
// //       })
// //       .addCase(fetchAllLeaves.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Apply Leave
// //       .addCase(applyLeave.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //         state.success = null;
// //       })
// //       .addCase(applyLeave.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.leaves.unshift(action.payload.leave);
// //         state.success = "Leave application submitted successfully!";
// //       })
// //       .addCase(applyLeave.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Approve Leave
// //       .addCase(approveLeave.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //         state.success = null;
// //       })
// //       .addCase(approveLeave.fulfilled, (state, action) => {
// //         state.loading = false;
// //         const index = state.leaves.findIndex(
// //           (l) => l._id === action.payload.leave._id
// //         );
// //         if (index !== -1) {
// //           state.leaves[index] = action.payload.leave;
// //         }
// //         state.success = "Leave approved successfully!";
// //       })
// //       .addCase(approveLeave.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Reject Leave
// //       .addCase(rejectLeave.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //         state.success = null;
// //       })
// //       .addCase(rejectLeave.fulfilled, (state, action) => {
// //         state.loading = false;
// //         const index = state.leaves.findIndex(
// //           (l) => l._id === action.payload.leave._id
// //         );
// //         if (index !== -1) {
// //           state.leaves[index] = action.payload.leave;
// //         }
// //         state.success = "Leave rejected successfully!";
// //       })
// //       .addCase(rejectLeave.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       });
// //   },
// // });

// // // Export both clearError and clearSuccess
// // export const { clearError, clearSuccess } = leaveSlice.actions;
// // export default leaveSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { leaveAPI } from "../api/leave";

// export const applyLeave = createAsyncThunk(
//   "leave/apply",
//   async (data, { rejectWithValue }) => {
//     try {
//       const response = await leaveAPI.applyLeave(data);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchMyLeaves = createAsyncThunk(
//   "leave/fetchMy",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await leaveAPI.getMyLeaves();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchAllLeaves = createAsyncThunk(
//   "leave/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const response = await leaveAPI.getAllLeaves(params);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const approveLeave = createAsyncThunk(
//   "leave/approve",
//   async (id, { rejectWithValue }) => {
//     try {
//       const response = await leaveAPI.approveLeave(id);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const rejectLeave = createAsyncThunk(
//   "leave/reject",
//   async (id, { rejectWithValue }) => {
//     try {
//       const response = await leaveAPI.rejectLeave(id);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// const leaveSlice = createSlice({
//   name: "leave",
//   initialState: {
//     leaves: [],
//     loading: false,
//     error: null,
//     success: null,
//   },
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//     clearSuccess: (state) => {
//       state.success = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch My Leaves
//       .addCase(fetchMyLeaves.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchMyLeaves.fulfilled, (state, action) => {
//         state.loading = false;
//         state.leaves = action.payload.leaves || [];
//       })
//       .addCase(fetchMyLeaves.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch All Leaves
//       .addCase(fetchAllLeaves.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAllLeaves.fulfilled, (state, action) => {
//         state.loading = false;
//         state.leaves = action.payload.leaves || [];
//       })
//       .addCase(fetchAllLeaves.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Apply Leave
//       .addCase(applyLeave.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(applyLeave.fulfilled, (state, action) => {
//         state.loading = false;
//         state.leaves.unshift(action.payload.leave);
//         state.success = "Leave application submitted!";
//       })
//       .addCase(applyLeave.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Approve Leave
//       .addCase(approveLeave.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(approveLeave.fulfilled, (state, action) => {
//         state.loading = false;
//         const index = state.leaves.findIndex(
//           (l) => l._id === action.payload.leave._id
//         );
//         if (index !== -1) state.leaves[index] = action.payload.leave;
//         state.success = "Leave approved successfully!";
//       })
//       .addCase(approveLeave.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Reject Leave
//       .addCase(rejectLeave.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(rejectLeave.fulfilled, (state, action) => {
//         state.loading = false;
//         const index = state.leaves.findIndex(
//           (l) => l._id === action.payload.leave._id
//         );
//         if (index !== -1) state.leaves[index] = action.payload.leave;
//         state.success = "Leave rejected successfully!";
//       })
//       .addCase(rejectLeave.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { clearError, clearSuccess } = leaveSlice.actions;
// export default leaveSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { leaveAPI } from "../api/leave";

// Thunks
export const applyLeave = createAsyncThunk(
  "leave/apply",
  async (data, { rejectWithValue }) => {
    try {
      const response = await leaveAPI.applyLeave(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchMyLeaves = createAsyncThunk(
  "leave/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const response = await leaveAPI.getMyLeaves();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchAllLeaves = createAsyncThunk(
  "leave/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const response = await leaveAPI.getAllLeaves(params);
      return response.data; // Returns { leaves: [...] }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const approveLeave = createAsyncThunk(
  "leave/approve",
  async (id, { rejectWithValue }) => {
    try {
      const response = await leaveAPI.approveLeave(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const rejectLeave = createAsyncThunk(
  "leave/reject",
  async (id, { rejectWithValue }) => {
    try {
      const response = await leaveAPI.rejectLeave(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const leaveSlice = createSlice({
  name: "leave",
  initialState: {
    leaves: [],
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Leaves (Admin)
      .addCase(fetchAllLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllLeaves.fulfilled, (state, action) => {
        state.loading = false;
        // CRITICAL: Access the nested 'leaves' array from the API response
        state.leaves = action.payload.leaves || [];
      })
      .addCase(fetchAllLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Apply Leave
      .addCase(applyLeave.fulfilled, (state, action) => {
        state.leaves.unshift(action.payload.leave);
        state.success = "Leave applied successfully!";
      })
      // Approve/Reject
      .addCase(approveLeave.fulfilled, (state, action) => {
        const index = state.leaves.findIndex(
          (l) => l._id === action.payload.leave._id
        );
        if (index !== -1) state.leaves[index] = action.payload.leave;
        state.success = "Leave Approved";
      })
      .addCase(rejectLeave.fulfilled, (state, action) => {
        const index = state.leaves.findIndex(
          (l) => l._id === action.payload.leave._id
        );
        if (index !== -1) state.leaves[index] = action.payload.leave;
        state.success = "Leave Rejected";
      })
      // Reset error on any new attempt
      .addCase(applyLeave.pending, (state) => {
        state.error = null;
      })
      .addCase(approveLeave.pending, (state) => {
        state.error = null;
      })
      .addCase(rejectLeave.pending, (state) => {
        state.error = null;
      });
  },
});

export const { clearError, clearSuccess } = leaveSlice.actions;
export default leaveSlice.reducer;
