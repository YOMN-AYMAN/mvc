import mongoose from "mongoose"
import "dotenv/config"

export const dbConnection = ()=>{
    mongoose.connect(process.env.DB_URL).then(()=>{
        console.log("mongoDB connected successfully")
    }).catch((error)=>{
        console.log("connecting failed there is an error " , error)
    })
}