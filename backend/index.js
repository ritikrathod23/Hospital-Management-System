import express  from "express";
import mongooseConnect from "./config/mongooseConfig.js";
import userRoute from "./routes/userRoute.js"
import appointmentRoute from "./routes/appointmentRoute.js"
import cookieParser from "cookie-parser";
const app = express()


import cors from "cors"
const corsOption = {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST', 'PATCH', 'PUT'],
        credentials: true,
    }

const PORT = 3000;

//middlewares 
app.use(cors(corsOption))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())


//route
app.use("/user", userRoute  )
app.use("/appointment", appointmentRoute )
// app.use("/admin", adminRoute )


app.get('/', (req,res) =>{
    res.send("hello")
})
 

mongooseConnect()
app.listen(PORT, () => {
    console.log("Server started")
})