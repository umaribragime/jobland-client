import { configureStore } from "@reduxjs/toolkit";
import { createLogger } from "redux-logger";
import homePageReducer from "./screens/homePage/state";

const logger = createLogger();

export const store = configureStore({
  reducer: {
    homePage: homePageReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
