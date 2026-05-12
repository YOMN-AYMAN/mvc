import { Schema, model } from 'mongoose'

const messageSchema = new Schema({
    message:{
        type:String
    },
    user:{
        type:String
    },
},{
    versionKey:false,
    timeseries:{
        createdAt:true,
        updatedAt:false
    }
})



export const messages = model('message', messageSchema)
