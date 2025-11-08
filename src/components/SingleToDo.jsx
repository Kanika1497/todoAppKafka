import React,{useState} from "react";
import DeleteTodo from "./DeleteTodo";
import UpdateTodo from "./UpdateTodo";
import { useDispatch } from "react-redux";
import { fetchTodoList, updateTodo } from "../redux/TodoList";

export default function SingleTodo({ id, task }) {
  const [update, setUpdate] = useState(false);
  const [updatedTask,setUpdatedTask]=useState({
    "task":task,
    
  })
   const dispatch=useDispatch()
   const handleUpdate =async(e)=>{
      e.preventDefault()
      setUpdate(!update)
      dispatch(updateTodo({ id: id, reqBody: updatedTask }))
      .unwrap() 
      .then(dispatch(fetchTodoList()))
      // optional: unwraps promise to handle success/error
      .then((res) => {
        console.log("Updated successfully:", res);
      })
      .catch((err) => {
        console.error("Update failed:", err);
        alert("Something went wrong",err);
      });
  }
  const handleChange=(e)=>{
    console.log(e)
      const {name,value}=e.target
      setUpdatedTask((prev)=>({
        ...prev,
        [name]:value
      }))
  }
  if(update){
    return (
      <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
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
        value={updatedTask.task}
        name="task"
        onChange={handleChange}
      />
      <button
        style={{
        backgroundColor: "#facc15",
        color: "white",
        border: "none",
        borderRadius: "6px",
        padding: "6px 10px",
        cursor: "pointer",
        fontSize: "13px",
      }}
        onClick={handleUpdate}
      >
        Update
      </button>
    </div>
    )
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#f9fafb",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "10px 12px",
      }}
    >
      <p style={{ margin: 0, fontSize: "14px", color: "#111827" }}>{task}</p>
      <div style={{ display: "flex", gap: "8px" }}>
        <DeleteTodo id={id}/>
        <UpdateTodo id={id} update={update} setUpdate={setUpdate}/>
      </div>
    </div>
  );
}
