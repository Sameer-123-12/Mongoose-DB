import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String   
})

const User = mongoose.model("students", userSchema);

export default User;