const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/' , auth , async(req , res) => {
    const tasks = await Task.find({ userId: req.user});
    res.json(tasks);
});

router.post('/' , auth , async(req,res) =>{
    const task = await Task.create({
        title: req.body.title,
        completed: false,
        userId: req.user
    });
    res.json(task);
})

router.delete('/:id', auth , async(req,res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json("task deleted");
})

module.exports = router;