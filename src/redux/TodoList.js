import { createSlice ,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios'

//Async thunk to fetch Todos
export const fetchTodoList=createAsyncThunk("Todo/fetchAll",async()=>{
    const response=await axios.get("http://localhost:5000/api/todo")
    return response.data
})
//Async to create new Todo
export const createNewTodo=createAsyncThunk("create/Todo",async(reqBody)=>{
    const response=await axios.post("http://localhost:5000/api/todo",reqBody)
    return response.data
})

export const deleteTodo=createAsyncThunk("delete/Todo",async(id)=>{
    const response=await axios.delete(`http://localhost:5000/api/todo/${id}`)
    return response.data
})

export const updateTodo=createAsyncThunk("update/Todo",async({id,reqBody})=>{
    const response=await axios.put(`http://localhost:5000/api/todo/${id}`,reqBody)
    return response.data
})



export const counterSlice = createSlice({
  name: 'todo',
  initialState:{
    data:[],
    loading:false,
    error:null
  },
  reducers: {
    //this synchronous
  },
  extraReducers:(builder)=>{
    //this is for async
    builder
    .addCase(fetchTodoList.pending,(state)=>{
        state.loading=true
    })
    .addCase(fetchTodoList.fulfilled,(state,action)=>{
        state.loading=false,
        state.data=action.payload
        state.error=null
    })
    .addCase(fetchTodoList.rejected,(state,action)=>{
        state.error=action.error.message
    })

    //create Todo
    .addCase(createNewTodo.fulfilled,(state,action)=>{
        state.data.push(action.payload)
         state.error=null
    })
    .addCase(createNewTodo.rejected,(state,action)=>{
        state.error=action.error.message
    })

    //delete todo
    .addCase(deleteTodo.fulfilled,(state,action)=>{
        state.data=state.data.filter((list)=> list._id !== action.payload._id)
         state.error=null
    })
    .addCase(deleteTodo.rejected,(state)=>{
        state.error=action.error.message
    })
    
    //update todo
    .addCase(updateTodo.fulfilled,(state,action)=>{
        const updatedData=action.payload
        const index=state.data.findIndex((t)=>t._id=== updatedData._id)
        if(index !== -1){
            state.data[index]=updatedData
        }
         state.error=null
        
    })
    .addCase(updateTodo.rejected,(state,action)=>{
        state.error=action.error.message
    })


  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer