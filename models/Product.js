import mongoose from "mongoose";

const Product = new mongoose.Schema({
    title: {type: String , require: true},
    discription: {type: String , require: true},
    date: {type: Number , require: true},
});


export default mongoose.model("Product" , Product)
