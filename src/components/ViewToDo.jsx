import React from "react";
import SingleToDo from "./SingleToDo";
import { useSelector} from "react-redux";
export default function ViewTodo() {
  const data=useSelector((state)=> state.todo.data)
  return (
    <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
      {
         data.length >0 &&
        data.map((list)=>(
          <SingleToDo key={list._id} id={list._id} task={list.task}/>
        ))
}
    </div>
  );
}
