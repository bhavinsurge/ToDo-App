import { combineReducers } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";
import alertReducer from "./alertSlice";

const rootReducer = combineReducers({
    tasks: taskReducer,
    alert: alertReducer,
})

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
