import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
  },
  detail: {
    type: String,
    required: true
  }
}, {
  timestamps: true
})
const Task = mongoose.model('Task', TaskSchema)
export default Task