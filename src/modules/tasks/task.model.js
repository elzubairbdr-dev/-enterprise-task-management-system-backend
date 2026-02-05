const { string, required } = require('joi');
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    
    titel:{
        type: String,
        required: true,
    },
    
    discription: {
        type: String,
    },

    status: {
        type: String,
        enum: [ "todo", "in-progress", "done"],
        default: "todo"
    },

    priority: {
        type: String,
        enum: [ "low", "medium", "high" ],
        default: "medium",
    },

    dueDate: {
        type: Date,
    },

    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
    },

    assignedTo: {
         type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
},
    {timestamps: true}
);


module.exports = mongoose.model("Task", taskSchema);