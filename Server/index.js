import express from "express";
import authRouter from "./Routes/routes.js";
import dotenv from 'dotenv'
import {connectDB} from './lib/Database.js'
import cors from 'cors'

const app = express();
dotenv.config();
const PORT = process.env.PORT;
app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());
app.use('/auth' , authRouter);

app.listen(PORT , () => {
    console.log("Server is running Port: " + PORT);
    connectDB();
});
