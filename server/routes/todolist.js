const express=require('express');
const router=express.Router();
const Todo=require('../model/todolist')


router.post('/',async(req,res)=>{
    console.log("started")
    const reqBody=req.body;
    const newTodo=new Todo(reqBody);
    try{
        const response= await newTodo.save();
        if(response){
            res.status(201).json(response);
        }
    }
    catch(err){
        res.status(404).json({msg : "failed to create Todo"})
    }
    


})
router.get('/',async(req,res)=>{
    try{
         console.log("started")
        const response=await Todo.find();
        if(response.length >0){
            res.status(200).json(response)
            console.log(response.length);
        }
        else if(response.length===0){
             res.status(200).json({msg:"No task Pending"})
        }
        else{
            res.status(404).json({msg:"No task found"})
        }
    }
    catch(err){
        res.status(404).json({msg:err})
    }
})

router.put('/:id',async(req,res)=>{
    const id=req.params.id
    const reqBody=req.body
    try{
        const response=await Todo.findByIdAndUpdate(
            id,
            reqBody,
            { "new" : true}
        )
        if(response){
             res.status(200).json(response)
        }
        else{
            res.status(404).json({msg:"No task found with id ",id})
        }
    }
    catch(err){
        res.status(404).json({msg:"No task found with id ",id})
    }
})

router.delete("/:id",async(req,res)=>{
    const id=req.params.id
    try{
        const response= await Todo.findByIdAndDelete(id)
        if(response){
            res.status(200).json(response)
        }
        else{
            res.status(404).json({msg:"No task found with id ",id})
        }
    }
    catch(err){
        res.status(404).json({msg:"No task found with id ",id})
    }
})
module.exports=router