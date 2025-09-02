const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const TodoModel=require('./Models/Todo');

const app=express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")

app.get('/get',(req,res)=>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.put('/update/:id',(req,res) => {
    const {id}=req.params;
    TodoModel.findByIdAndUpdate(id, {done: true})
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.delete('/delete/:id',(req,res) => {
    const {id}=req.params;
    TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/add',(req,res) => {
    const Task=req.body.task;
    TodoModel.create({
        task:Task
    }).then(data => res.json(data))
    .catch(err => res.json(err))
})

app.listen(3001,() => {
    console.log("Server started on port 3001");
})
