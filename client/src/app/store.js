import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import grievanceReducer from '../features/grievances/grievanceSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    grievances: grievanceReducer,
  },
});
