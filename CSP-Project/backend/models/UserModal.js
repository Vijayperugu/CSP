import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    village:{
        type:String,
       
    },
    password:{
        type:String,
        required:true
    }
})

const userModal = mongoose.model('user',userSchema);
export default userModal;