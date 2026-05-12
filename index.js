import express from 'express'
import { dbConnection } from './connection/dbConnection.js'
import { userRouter } from './src/modules/user/user.routes.js'
import { messagesRouter } from './src/modules/messages/messages.routes.js'
import { loginRouter } from './src/modules/login/login.routes.js'
import { registerRouter } from './src/modules/register/register.routes.js'
import { homeRouter } from './src/modules/home/home.routes.js'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import "dotenv/config"

const app = express()
const port =process.env.PORT || 3000


app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false ,
    saveUninitialized:true,
    store:MongoStore.create({
        mongoUrl:process.env.DB_URL,
        collectionName:"sessions"
    })
}))


dbConnection()
app.use("/", homeRouter)
app.use("/", loginRouter)
app.use("/", registerRouter)
app.use("/", messagesRouter)
app.use("/", userRouter)


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))


export default app
