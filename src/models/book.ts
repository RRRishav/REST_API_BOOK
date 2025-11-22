import { Schema ,model} from "mongoose"

interface book{
    name:string,
    author:string,
    publishyear:number,
    description:string
}

const bookSchema = new Schema<book>({
     name:{
        required:true,
        type:String
     },
     author:{
        required:true,
        type:String
     },
     publishyear:{
        type:Number
     },
     description:{
        type:String,
        trim:true
     }
})


const Book = model<book>("Book",bookSchema)


export {book,Book};