const mongoose=require("mongoose");
const studentSchema=new mongoose.Schema({
    name:{type: String, required: true},
    age:{type: Number, required: true},
    course:{type: String, required: true},
    address:{type: String, required: true,enum:["Haryana","UP"]},
    phoneNumber:{type: Number, required: true}
});
const Student=mongoose.model("Student",studentSchema);

module.exports=Student;
