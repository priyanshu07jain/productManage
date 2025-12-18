import express from "express";
import dotenv from 'dotenv';
import { connectDB } from "./confiq/db.js";
import userAuthRouter from "./routes/authRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser())

app.use('/',userAuthRouter);
app.use('/',productRouter);
const PORT = process.env.PORT || 7777;
connectDB().then(() => {
  console.log("Connected to the database");
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
}).catch((error) => {
  console.error("Database connection failed:", error);
});

