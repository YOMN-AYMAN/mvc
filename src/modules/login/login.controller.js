import { messages } from "../../../connection/models/messages.model.js"
import { users } from "../../../connection/models/user.model.js"



const login = (req , res)=>{
    res.render("login.ejs" , {
        error:req.query.error , 
        session:req.session 
    })
}


const handleLogin = async(req , res)=>{

    let isExist = await users.findOne({email:req.body.email})
    if(isExist && isExist.password == req.body.password){
        req.session.isLoggedin = true
        req.session.userId = isExist._id
        req.session.name = isExist.name
        return res.redirect("/messages")
    }

    return res.redirect("/login?error=incorrect email or password")


}


const logout =async(req , res)=>{
    req.session.destroy()
    res.redirect("/login")
}

export{login , handleLogin , logout}