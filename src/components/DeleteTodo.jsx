import React from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, fetchTodoList } from "../redux/TodoList";

export default function DeleteTodo({id}) {
  const dispatch=useDispatch()
  const handleDelete=async()=>{
    dispatch(deleteTodo(id))
    dispatch(fetchTodoList())
    if(error)(
       alert("deletion failed",err)
    )
  }
  return (
    <button
      style={{
        backgroundColor: "#ef4444",
        color: "white",
        border: "none",
        borderRadius: "6px",
        padding: "6px 10px",
        cursor: "pointer",
        fontSize: "13px",
      }}
      onClick={handleDelete}
    >
      Delete
    </button>
  );
}
