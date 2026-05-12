import QRCode from "qrcode"
import { messages } from "../../../connection/models/messages.model.js";

const message =async (req , res)=>{

    const url = `${req.protocol}://${req.get("host")}/user/${req.session.userId}`

    let qrCode;
    await QRCode.toDataURL("url")
    .then(url=>{
        // console.log(url)
        qrCode = url
    })
    .catch(error=>console.log(error))


    let data = await messages.find({user:req.session.userId})

    
    if(req.session.isLoggedin){
        res.render("messages.ejs" , {url , session:req.session , qrCode , data})
    }
    else{
        res.redirect("/login")
    }
}

export{message}