const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    task: { type: String, required: true },
    description: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['Pending', 'In-Progress', 'Completed'], 
        default: 'Pending' 
    }
}, { timestamps: true }); // This automatically adds createdAt and updatedAt

module.exports = mongoose.model('Task', TaskSchema);