import express from "express";
import mongoose from "mongoose";
import authRoute from "./routes/authRoute.js";
import productRoute from "./routes/productsRoute.js";
const PORT = 5000;

const app = express();

app.use(express.json());
app.use("/auth" ,authRoute);
app.use("/product" ,productRoute);

const start = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/products");
    app.listen(PORT, () => {
      console.log(`Сервер успешно запущен ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
