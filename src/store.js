import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './redux/TodoList'
export const store = configureStore({
  reducer: {
   todo : todoReducer
  },
})