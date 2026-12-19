import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect('mongodb://localhost:27017/myFirstDB')
        console.log ("DataBase connected");
    }catch(error){
        console.log("DataBase Connection error: ",error);
    };  
};
export default connectDB;