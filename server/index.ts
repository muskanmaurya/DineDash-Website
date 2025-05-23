import express from "express";
import dotenv from "dotenv";
import { Request, Response } from "express";
import morgan from "morgan";
import bodyParser from "body-parser";
import cors from "cors";
import connectDB from "./db/connectDB";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

//defaut middewared for any mern project
app.use(morgan("dev"));
app.use(express.json());
app.use(bodyParser.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

const corsOptions={
    origin:`${process.env.FRONTEND_URL}`,
    credentials:true,
};

app.use(cors(corsOptions));

//defult root
app.get("/", (req: Request, res: Response) => {
  res.send(`server is running `);
});

//api




app.listen(port, () => {
  console.log(`server is runing on port ${port}`);
  connectDB();
});
