const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: { type: String, required: true },
    marks: { type: Number, required: true },
    city: { type: String, required: true },
    gender: { type: String, required: true },
    skills: { type: [String], required: true },
    isPlaced: { type: Boolean, required: true },
    salary: { type: Number, required: true }
});

const User = mongoose.model('User', userSchema);
module.exports = User;