import { messages } from "../../../connection/models/messages.model.js"


const user =  (req , res)=>{
    res.render("user.ejs" , {userId:req.params.id , session:req.session })
}

const sendMessage = async(req , res)=>{
    req.body.user = req.params.id
    await messages.insertMany(req.body)
    res.redirect("/user/"+req.params.id)
}


export{user , sendMessage}