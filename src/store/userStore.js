import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../slice/UserSlice';

export const userStore = configureStore({
    reducer: {
        user: userReducer
    }
});