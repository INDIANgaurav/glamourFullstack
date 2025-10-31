import { configureStore } from "@reduxjs/toolkit";
import AlertsReducer from "./features/alerts/alertsSlice";

export const store = configureStore({
  reducer: {
    alerts: AlertsReducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: false,
    });
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
