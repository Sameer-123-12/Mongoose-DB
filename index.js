import mongoose, { mongo } from 'mongoose';

const dbConnection = async () => {
    try{
       await mongoose.connect("mongodb://localhost:27017/myFirstDB");
       console.log("Database is connected");
    }catch(error) {
      console.log("DataBase Connection error: ",error);
    }
}
dbConnection();

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
})

const studentModel = mongoose.model("students", studentSchema);

const getStudent = async () => {
    try{
        const student = await studentModel.find({});
        console.log("Student Data", student);
    }catch(error){
        console.log("Error Fetching student: ", error);
    }
};

getStudent();