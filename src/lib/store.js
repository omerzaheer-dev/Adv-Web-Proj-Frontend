import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import counterReducer from "@/features/counter/counterSlice";
import authReducer from "./features/authSlice";
import employeeReducer from "./features/employeeSlice";
import attendanceReducer from "./features/attendanceSlice";
import leaveReducer from "./features/leaveSlice";
const persistConfig = {
  key: "root",
  version: 1,
  storage,
};
const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  employee: employeeReducer,
  attendance: attendanceReducer,
  leave: leaveReducer,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
export const persistor = persistStore(store);
