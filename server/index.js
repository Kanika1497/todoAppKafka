const express= require('express');
const app=express();
const cors=require('cors')
const dotenv=require('dotenv');
const mongoose=require('mongoose')
const morgan=require('morgan')
const router=require("./routes/todolist")
dotenv.config();

mongoose.connect(process.env.MONGO_URI)
.then(()=>(console.log("Database connected successfully")))
.catch((err)=>(console.log("Datbase connection failed due to ",err)));

app.use(cors());
app.use(morgan('dev'))
app.use(express.json())
app.use('/api/todo',router);
app.listen(process.env.PORT,()=>(console.log("Server running on port",process.env.PORT)));
