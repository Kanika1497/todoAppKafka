import React, { useState, useEffect } from "react";
import CreateTodo from "./components/CreateToDo";
import ViewToDo from "./components/ViewToDo";
import axios from "axios";

import { useSelector, useDispatch } from "react-redux";
import { fetchTodoList } from "./redux/TodoList";
export default function App() {
  const { data, loading, error } = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchTodoList());
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          color: "#2563eb",
          marginBottom: "20px",
        }}
      >
        My Todo App
      </h1>

      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "16px",
        }}
      >
        <CreateTodo />
        {loading ? (
          <div
            style={{
              minHeight: "100vh",
              backgroundColor: "#f3f4f6",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "30px",
            }}
          >
            Data loading.....
          </div>
        ) : (
          <div>
            {data.length === 0 ? <div> No pending task </div> : <ViewToDo />}
          </div>
        )}
      </div>
    </div>
  );
}
