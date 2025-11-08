import React,{useState}from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodoList, createNewTodo } from "../redux/TodoList";

export default function CreateTodo() {
  const dispatch=useDispatch()
 const [newList,setNewList]=useState({
  "task":""
 });
  const error=useSelector((state)=> state.todo.error)

 const handleChange=(e)=>{
  const {name,value}=e.target
  setNewList((prev)=>({
    ...prev,
    [name]:value,
  }))
 }

 const handleSubmit=(e)=>{
  e.preventDefault();
    dispatch(createNewTodo(newList))
    dispatch(fetchTodoList())
 }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <input
        type="text"
        placeholder="Enter a new todo..."
        style={{
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          padding: "8px",
          outline: "none",
          fontSize: "14px",
        }}
        value={newList.task}
        name="task"
        onChange={handleChange}
      />
      <button
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "8px 0",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "14px",
        }}
        onClick={handleSubmit}
      >
        Add Todo
      </button>
    </div>
  );
}
