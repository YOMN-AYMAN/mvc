import { Schema, model } from 'mongoose'

const userSchema = new Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    PasswordConfirmation:{
        type:String
    },
},{
    versionKey:false,
    timeseries:{
        createdAt:true,
        updatedAt:false
    }
})



export const users = model('user', userSchema)