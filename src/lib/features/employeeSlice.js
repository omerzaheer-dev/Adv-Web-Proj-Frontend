// // // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // // import { employeeAPI } from "../api/employee";

// // // export const fetchEmployees = createAsyncThunk(
// // //   "employee/fetchEmployees",
// // //   async (params, { rejectWithValue }) => {
// // //     try {
// // //       const response = await employeeAPI.getEmployees(params);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(error.response?.data || error.message);
// // //     }
// // //   }
// // // );

// // // export const createEmployee = createAsyncThunk(
// // //   "employee/create",
// // //   async (data, { rejectWithValue }) => {
// // //     try {
// // //       const response = await employeeAPI.createEmployee(data);
// // //       return response.data;
// // //     } catch (error) {
// // //       return rejectWithValue(error.response?.data || error.message);
// // //     }
// // //   }
// // // );

// // // export const deleteEmployee = createAsyncThunk(
// // //   "employee/delete",
// // //   async (id, { rejectWithValue }) => {
// // //     try {
// // //       await employeeAPI.deleteEmployee(id);
// // //       return id;
// // //     } catch (error) {
// // //       return rejectWithValue(error.response?.data || error.message);
// // //     }
// // //   }
// // // );

// // // const employeeSlice = createSlice({
// // //   name: "employee",
// // //   initialState: {
// // //     employees: [],
// // //     meta: null,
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
// // //       .addCase(fetchEmployees.pending, (state) => {
// // //         state.loading = true;
// // //       })
// // //       .addCase(fetchEmployees.fulfilled, (state, action) => {
// // //         state.loading = false;
// // //         state.employees = action.payload.data;
// // //         state.meta = action.payload.meta;
// // //       })
// // //       .addCase(fetchEmployees.rejected, (state, action) => {
// // //         state.loading = false;
// // //         state.error = action.payload;
// // //       })
// // //       .addCase(createEmployee.fulfilled, (state) => {
// // //         state.loading = false;
// // //       })
// // //       .addCase(deleteEmployee.fulfilled, (state, action) => {
// // //         state.employees = state.employees.filter(
// // //           (emp) => emp._id !== action.payload
// // //         );
// // //       });
// // //   },
// // // });

// // // export const { clearError } = employeeSlice.actions;
// // // export default employeeSlice.reducer;

// // import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// // import { employeeAPI } from "../api/employee";

// // export const fetchEmployees = createAsyncThunk(
// //   "employee/fetchEmployees",
// //   async (params = {}, { rejectWithValue }) => {
// //     try {
// //       const response = await employeeAPI.getEmployees(params);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const fetchEmployeeById = createAsyncThunk(
// //   "employee/fetchById",
// //   async (id, { rejectWithValue }) => {
// //     try {
// //       const response = await employeeAPI.getEmployeeById(id);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const createEmployee = createAsyncThunk(
// //   "employee/create",
// //   async (data, { rejectWithValue }) => {
// //     try {
// //       const response = await employeeAPI.createEmployee(data);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const updateEmployee = createAsyncThunk(
// //   "employee/update",
// //   async ({ id, data }, { rejectWithValue }) => {
// //     try {
// //       const response = await employeeAPI.updateEmployee(id, data);
// //       return response.data;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // export const deleteEmployee = createAsyncThunk(
// //   "employee/delete",
// //   async (id, { rejectWithValue }) => {
// //     try {
// //       await employeeAPI.deleteEmployee(id);
// //       return id;
// //     } catch (error) {
// //       return rejectWithValue(
// //         error.response?.data || { message: error.message }
// //       );
// //     }
// //   }
// // );

// // const initialState = {
// //   employees: [],
// //   selectedEmployee: null,
// //   meta: null,
// //   loading: false,
// //   error: null,
// //   success: null,
// // };

// // const employeeSlice = createSlice({
// //   name: "employee",
// //   initialState,
// //   reducers: {
// //     clearError: (state) => {
// //       state.error = null;
// //     },
// //     clearSuccess: (state) => {
// //       state.success = null;
// //     },
// //     clearSelectedEmployee: (state) => {
// //       state.selectedEmployee = null;
// //     },
// //   },
// //   extraReducers: (builder) => {
// //     builder
// //       // Fetch Employees
// //       .addCase(fetchEmployees.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //       })
// //       .addCase(fetchEmployees.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.employees = action.payload.data || [];
// //         state.meta = action.payload.meta || null;
// //       })
// //       .addCase(fetchEmployees.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Fetch Employee By ID
// //       .addCase(fetchEmployeeById.pending, (state) => {
// //         state.loading = true;
// //       })
// //       .addCase(fetchEmployeeById.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.selectedEmployee = action.payload.user;
// //       })
// //       .addCase(fetchEmployeeById.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Create Employee
// //       .addCase(createEmployee.pending, (state) => {
// //         state.loading = true;
// //         state.error = null;
// //       })
// //       .addCase(createEmployee.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.employees.unshift(action.payload.user);
// //         state.success = "Employee created successfully";
// //       })
// //       .addCase(createEmployee.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Update Employee
// //       .addCase(updateEmployee.pending, (state) => {
// //         state.loading = true;
// //       })
// //       .addCase(updateEmployee.fulfilled, (state, action) => {
// //         state.loading = false;
// //         const index = state.employees.findIndex(
// //           (emp) => emp._id === action.payload.user._id
// //         );
// //         if (index !== -1) {
// //           state.employees[index] = action.payload.user;
// //         }
// //         state.success = "Employee updated successfully";
// //       })
// //       .addCase(updateEmployee.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       })
// //       // Delete Employee
// //       .addCase(deleteEmployee.pending, (state) => {
// //         state.loading = true;
// //       })
// //       .addCase(deleteEmployee.fulfilled, (state, action) => {
// //         state.loading = false;
// //         state.employees = state.employees.filter(
// //           (emp) => emp._id !== action.payload
// //         );
// //         state.success = "Employee deleted successfully";
// //       })
// //       .addCase(deleteEmployee.rejected, (state, action) => {
// //         state.loading = false;
// //         state.error = action.payload;
// //       });
// //   },
// // });

// // export const { clearError, clearSuccess, clearSelectedEmployee } =
// //   employeeSlice.actions;
// // export default employeeSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { employeeAPI } from "../api/employee";

// export const fetchEmployees = createAsyncThunk(
//   "employee/fetchEmployees",
//   async (params = {}, { rejectWithValue }) => {
//     try {
//       const response = await employeeAPI.getEmployees(params);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const fetchEmployeeById = createAsyncThunk(
//   "employee/fetchById",
//   async (id, { rejectWithValue }) => {
//     try {
//       const response = await employeeAPI.getEmployeeById(id);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const createEmployee = createAsyncThunk(
//   "employee/create",
//   async (data, { rejectWithValue }) => {
//     try {
//       const response = await employeeAPI.createEmployee(data);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const updateEmployee = createAsyncThunk(
//   "employee/update",
//   async ({ id, data }, { rejectWithValue }) => {
//     try {
//       const response = await employeeAPI.updateEmployee(id, data);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// export const deleteEmployee = createAsyncThunk(
//   "employee/delete",
//   async (id, { rejectWithValue }) => {
//     try {
//       await employeeAPI.deleteEmployee(id);
//       return id;
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data || { message: error.message }
//       );
//     }
//   }
// );

// const employeeSlice = createSlice({
//   name: "employee",
//   initialState: {
//     employees: [],
//     selectedEmployee: null,
//     meta: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//     clearSelectedEmployee: (state) => {
//       state.selectedEmployee = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch Employees
//       .addCase(fetchEmployees.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchEmployees.fulfilled, (state, action) => {
//         state.loading = false;
//         state.employees = action.payload.data || [];
//         state.meta = action.payload.meta || null;
//       })
//       .addCase(fetchEmployees.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Fetch Employee By Id
//       .addCase(fetchEmployeeById.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchEmployeeById.fulfilled, (state, action) => {
//         state.loading = false;
//         state.selectedEmployee = action.payload.user;
//       })
//       .addCase(fetchEmployeeById.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Create Employee
//       .addCase(createEmployee.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(createEmployee.fulfilled, (state, action) => {
//         state.loading = false;
//         state.employees.unshift(action.payload.user);
//       })
//       .addCase(createEmployee.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Update Employee
//       .addCase(updateEmployee.fulfilled, (state, action) => {
//         state.loading = false;
//         const index = state.employees.findIndex(
//           (emp) => emp._id === action.payload.user._id
//         );
//         if (index !== -1) {
//           state.employees[index] = action.payload.user;
//         }
//       })
//       // Delete Employee
//       .addCase(deleteEmployee.fulfilled, (state, action) => {
//         state.employees = state.employees.filter(
//           (emp) => emp._id !== action.payload
//         );
//       });
//   },
// });

// export const { clearError, clearSelectedEmployee } = employeeSlice.actions;
// export default employeeSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { employeeAPI } from "../api/employee";

export const fetchEmployees = createAsyncThunk(
  "employee/fetchEmployees",
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await employeeAPI.getEmployees(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const createEmployee = createAsyncThunk(
  "employee/create",
  async (data, { rejectWithValue }) => {
    try {
      const response = await employeeAPI.createEmployee(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  "employee/delete",
  async (id, { rejectWithValue }) => {
    try {
      await employeeAPI.deleteEmployee(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
);

const employeeSlice = createSlice({
  name: "employee",
  initialState: {
    employees: [],
    meta: null,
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
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.employees = action.payload.data || [];
        state.meta = action.payload.meta || null;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.user) {
          state.employees.unshift(action.payload.user);
        }
        state.success = "Employee created successfully!";
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.employees = state.employees.filter(
          (emp) => emp._id !== action.payload
        );
        state.success = "Employee deleted successfully!";
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSuccess } = employeeSlice.actions;
export default employeeSlice.reducer;
