import mongoose from "mongoose";
import 'dotenv/config'

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTION as string)
    console.log('Kết nối tới database thành công !')
  } catch (error) {
    console.log(error)
  };
}