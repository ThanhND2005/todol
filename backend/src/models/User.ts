import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  username :{
    type: String,
    required: true,
    unique: true, 
    lowercase: true,
    trim: true
  },
  hashPassword :
  {
    type: String,
    required: true,
  },
  displayName: {
    type: String, 
    required: true,
    trim : true,
  },
  avatarUrl :{
    type: String, 
  }
},
{
  timestamps: true
})
const User = mongoose.model("User",UserSchema);
export default User