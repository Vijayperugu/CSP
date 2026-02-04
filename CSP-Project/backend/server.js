import express from 'express'
import http from 'http'
import cors from "cors";
import connectDb from "./config/mongodb.js";
import userRouter from './routes/userRoute.js';
import adminUserRouter from './routes/adminRoute.js';
import dotenv from "dotenv";
dotenv.config();



const app = express();
const server = http.createServer(app);
app.use(cors());
app.use(express.json());
connectDb();

app.get('/',(req,res)=>{
    res.send("Hello world")
})
app.use("/api/user", userRouter);
app.use("/api/admin", adminUserRouter);

server.listen(8000,()=>{
    console.log("Server is Running");
})



