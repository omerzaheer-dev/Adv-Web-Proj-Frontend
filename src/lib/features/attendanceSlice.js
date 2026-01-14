// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import { attendanceAPI } from "../api/attendance";

// // export const checkIn = createAsyncThunk(
// //   "attendance/checkIn",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       const response = await attendanceAPI.checkIn();
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(error.response?.data || error.message);
// //     }
// //   }
// // );

// // export const checkOut = createAsyncThunk(
// //   "attendance/checkOut",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       const response = await attendanceAPI.checkOut();
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(error.response?.data || error.message);
// //     }
// //   }
// // );

// // export const fetchMyAttendance = createAsyncThunk(
// //   "attendance/fetchMy",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       const response = await attendanceAPI.getMyAttendance();
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(error.response?.data || error.message);
// //     }
// //   }
// // );

// // export const fetchAllAttendance = createAsyncThunk(
// //   "attendance/fetchAll",
// //   async (params, { rejectWithValue }) => {
// //     try {
// //       const response = await attendanceAPI.getAllAttendance(params);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(error.response?.data || error.message);
// //     }
// //   }
// // );

// // const attendanceSlice = createSlice({
// //   name: "attendance",
// //   initialState: {
// //     records: [],
// //     todayAttendance: null,
// //     loading: false,
// //     error: null,
// //   },
// //   reducers: {
// //     clearError: (state) => {
// //       state.error = null;
// //     },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       .addCase(checkIn.fulfilled, (state, action) => {
// //         state.todayAttendance = action.payload.attendance;
// //       })
// //       .addCase(checkOut.fulfilled, (state, action) => {
// //         state.todayAttendance = action.payload.attendance;
// //       })
// //       .addCase(fetchMyAttendance.fulfilled, (state, action) => {
// //         state.records = action.payload.attendance;
// //       })
// //       .addCase(fetchAllAttendance.fulfilled, (state, action) => {
// //         state.records = action.payload.attendance;
// //       });
// //   },
// // });

// // export const { clearError } = attendanceSlice.actions;
// // export default attendanceSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { attendanceAPI } from "../api/attendance";

// export const checkIn = createAsyncThunk(
//   "attendance/checkIn",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.checkIn();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const checkOut = createAsyncThunk(
//   "attendance/checkOut",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.checkOut();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchMyAttendance = createAsyncThunk(
//   "attendance/fetchMy",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.getMyAttendance();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchAllAttendance = createAsyncThunk(
//   "attendance/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.getAllAttendance(params);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// const initialState = {
//   records: [],
//   todayAttendance: null,
//   loading: false,
//   error: null,
//   success: null,
// };

// const attendanceSlice = createSlice({
//   name: "attendance",
//   initialState,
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
//       // Check In
//       .addCase(checkIn.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(checkIn.fulfilled, (state, action) => {
//         state.loading = false;
//         state.todayAttendance = action.payload.attendance;
//         state.records.unshift(action.payload.attendance);
//         state.success = "Checked in successfully";
//       })
//       .addCase(checkIn.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Check Out
//       .addCase(checkOut.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(checkOut.fulfilled, (state, action) => {
//         state.loading = false;
//         state.todayAttendance = action.payload.attendance;
//         const index = state.records.findIndex(
//           (r) => r._id === action.payload.attendance._id
//         );
//         if (index !== -1) {
//           state.records[index] = action.payload.attendance;
//         }
//         state.success = "Checked out successfully";
//       })
//       .addCase(checkOut.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch My Attendance
//       .addCase(fetchMyAttendance.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchMyAttendance.fulfilled, (state, action) => {
//         state.loading = false;
//         state.records = action.payload.attendance || [];
//         // Set today's attendance
//         const today = new Date().toDateString();
//         state.todayAttendance =
//           state.records.find(
//             (r) => new Date(r.date).toDateString() === today
//           ) || null;
//       })
//       .addCase(fetchMyAttendance.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch All Attendance
//       .addCase(fetchAllAttendance.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchAllAttendance.fulfilled, (state, action) => {
//         state.loading = false;
//         state.records = action.payload.attendance || [];
//       })
//       .addCase(fetchAllAttendance.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { clearError, clearSuccess } = attendanceSlice.actions;
// export default attendanceSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { attendanceAPI } from "../api/attendance";

// export const checkIn = createAsyncThunk(
//   "attendance/checkIn",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.checkIn();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const checkOut = createAsyncThunk(
//   "attendance/checkOut",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.checkOut();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchMyAttendance = createAsyncThunk(
//   "attendance/fetchMy",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.getMyAttendance();
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchAllAttendance = createAsyncThunk(
//   "attendance/fetchAll",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const response = await attendanceAPI.getAllAttendance(params);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// const attendanceSlice = createSlice({
//   name: "attendance",
//   initialState: {
//     records: [],
//     todayAttendance: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Check In
//       .addCase(checkIn.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(checkIn.fulfilled, (state, action) => {
//         state.loading = false;
//         state.todayAttendance = action.payload.attendance;
//         // Add to records if not exists
//         const exists = state.records.find(
//           (r) => r._id === action.payload.attendance._id
//         );
//         if (!exists) {
//           state.records.unshift(action.payload.attendance);
//         }
//       })
//       .addCase(checkIn.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Check Out
//       .addCase(checkOut.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(checkOut.fulfilled, (state, action) => {
//         state.loading = false;
//         state.todayAttendance = action.payload.attendance;
//         // Update in records
//         const index = state.records.findIndex(
//           (r) => r._id === action.payload.attendance._id
//         );
//         if (index !== -1) {
//           state.records[index] = action.payload.attendance;
//         }
//       })
//       .addCase(checkOut.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch My Attendance
//       .addCase(fetchMyAttendance.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchMyAttendance.fulfilled, (state, action) => {
//         state.loading = false;
//         state.records = action.payload.attendance || [];
//         // Set today's attendance
//         const today = new Date().toDateString();
//         state.todayAttendance =
//           state.records.find(
//             (r) => new Date(r.date).toDateString() === today
//           ) || null;
//       })
//       .addCase(fetchMyAttendance.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch All Attendance
//       .addCase(fetchAllAttendance.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchAllAttendance.fulfilled, (state, action) => {
//         state.loading = false;
//         state.records = action.payload.attendance || [];
//       })
//       .addCase(fetchAllAttendance.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { clearError } = attendanceSlice.actions;
// export default attendanceSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { attendanceAPI } from "../api/attendance";

export const checkIn = createAsyncThunk(
  "attendance/checkIn",
  async (_, { rejectWithValue }) => {
    try {
      const response = await attendanceAPI.checkIn();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const checkOut = createAsyncThunk(
  "attendance/checkOut",
  async (_, { rejectWithValue }) => {
    try {
      const response = await attendanceAPI.checkOut();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const fetchMyAttendance = createAsyncThunk(
  "attendance/fetchMy",
  async (_, { rejectWithValue }) => {
    try {
      const response = await attendanceAPI.getMyAttendance();
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const fetchAllAttendance = createAsyncThunk(
  "attendance/fetchAll",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await attendanceAPI.getAllAttendance(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

const attendanceSlice = createSlice({
  name: "attendance",
  initialState: {
    records: [],
    todayAttendance: null,
    loading: false,
    error: null,
    success: null, // Add success state
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      // Add clearSuccess
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Check In
      .addCase(checkIn.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(checkIn.fulfilled, (state, action) => {
        state.loading = false;
        state.todayAttendance = action.payload.attendance;
        const exists = state.records.find(
          (r) => r._id === action.payload.attendance._id
        );
        if (!exists) {
          state.records.unshift(action.payload.attendance);
        }
        state.success = "Checked in successfully!";
      })
      .addCase(checkIn.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Check Out
      .addCase(checkOut.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(checkOut.fulfilled, (state, action) => {
        state.loading = false;
        state.todayAttendance = action.payload.attendance;
        const index = state.records.findIndex(
          (r) => r._id === action.payload.attendance._id
        );
        if (index !== -1) {
          state.records[index] = action.payload.attendance;
        }
        state.success = "Checked out successfully!";
      })
      .addCase(checkOut.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch My Attendance
      .addCase(fetchMyAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.records = action.payload.attendance || [];
        const today = new Date().toDateString();
        state.todayAttendance =
          state.records.find(
            (r) => new Date(r.date).toDateString() === today
          ) || null;
      })
      .addCase(fetchMyAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch All Attendance
      .addCase(fetchAllAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.records = action.payload.attendance || [];
      })
      .addCase(fetchAllAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export both actions
export const { clearError, clearSuccess } = attendanceSlice.actions;
export default attendanceSlice.reducer;
