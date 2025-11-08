import React,{useState} from "react";

export default function UpdateTodo({update ,setUpdate}) {
 
  const handleUpdate=()=>{
      setUpdate(!update);
  }

  return (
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
      Edit
    </button>
  );
}
