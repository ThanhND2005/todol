import express from 'express'
import { addTask, deleteTask, fetchTasks } from '~/controllers/taskController';

const router = express.Router()

router.post('/add', addTask);
router.delete('/delete', deleteTask)
router.get('/taskMe', fetchTasks);

export default router;