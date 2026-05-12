import { users } from "../../../connection/models/user.model.js"



const register = (req , res)=>{
    res.render("register.ejs" , {
        error:req.query.error , 
        session:null 
    })
}


const handleRegister = async(req , res)=>{

    let isExist = await users.findOne({email:req.body.email})
    if(isExist) return  res.redirect("/register?error=email is exist")

    await users.insertMany(req.body)
    res.redirect("/login")

}

export{register , handleRegister}

