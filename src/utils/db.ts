import mongoose from "mongoose";

export const connectDB:()=>Promise<void> = async  () =>{
    try{
         
    // const conn =    await  mongoose.connect(process.env.DB_URL as string);
    // console.log('database is connected successfully');
         
    }catch(error:any){
    //    console.log('error is occured',error.message)
    }
}