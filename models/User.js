import mongoose from "mongoose";

const User = new mongoose.Schema({
    name: {type: String , require: true},
    lastName: {type: String , require: true},
    surname: {type: String , require: false},
    age: {type: Number , require: true},
    login: {type: String , unique:  true , require: true},
    password: {type: String , require: true}
});


export default mongoose.model("User" , User)
