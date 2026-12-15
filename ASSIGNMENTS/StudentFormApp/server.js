import express from "express"
import mongoose from "mongoose"
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()

//read html form data
app.use(express.urlencoded({extended:true}));

//connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/StudentData")
   .then(()=>console.log("MongoDb connected"))
   .catch((err)=>console.log(err));
    
const studentSchema = new mongoose.Schema({
    studentID:Number,
    studentName:String,
    email:String,
    branch:String,
    rollNo:Number
})

//create student model
const Student = mongoose.model("Student",studentSchema);

//display html form
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,"public", 'form.html'))
});

//store student data in mongoDB
app.post('/addStudent',async(req,res)=>{
    const student=new Student({
        studentID:req.body.studentID,
        studentName:req.body.studentName,
        email:req.body.email,
        branch:req.body.branch,
        rollNo:req.body.rollNo
    });await student.save();
res.send("Student data added successfully");
});

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})
