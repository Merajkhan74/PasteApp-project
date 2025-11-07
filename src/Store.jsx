// import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './assets/Component/PasteSlice'
import { configureStore } from "@reduxjs/toolkit";

// import pasteReducer from "./assets/Component/PasteSlice";

export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
// export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
// export type AppDispatch = typeof store.dispatch