//how to make server

// import express

//make instance

//define port and listen 

import express,{Express,Request,Response} from "express";
const app:Express = express()
import { config } from "dotenv";
import cors from "cors"
import { connectDB } from "./utils/db";
import bookRouter from "./routes/bookRoute";
import routes from "./routes";



app.use(cors({
    origin: "*"
}))

app.use("/api",routes)
// app.use("/api",bookRouter);

connectDB()
const PORT = process.env.PORT || 3000;


app.get('/',(req:Request,res:Response)=>{
res.send('hello')
})

app.listen(PORT,()=>{
    console.log(`server is started ${PORT}`)
})