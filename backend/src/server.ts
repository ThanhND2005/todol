import { containsOperation } from './../node_modules/sift/src/core';
import 'dotenv/config'
import express from 'express';
import { connectDB } from './libs/DB';
import authRoute from './routes/authRoute';
import userRoute from './routes/userRoute';
import taskRoute from './routes/taskRoute'
import { protectedRoute } from './middlewares/authMiddleware';
import cookieParser from 'cookie-parser';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 5001
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));

//public routes
app.use("/api/auth", authRoute);

//protected routes
app.use(protectedRoute);
app.use("/api/users", userRoute);
app.use("/api/task", taskRoute);
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server đang được khởi chạy tại http://localhost:${PORT}`));
})
