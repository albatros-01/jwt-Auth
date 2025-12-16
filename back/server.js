const express=require('express')
const app=express()
const jwt=require('jsonwebtoken')
const mongoose=require('mongoose')
const cors=require('cors')
const Auth=require('./schema.js')
const bcrypt=require('bcrypt')
const cookie=require('cookie-parser')


mongoose.connect("mongodb://localhost:27017/AuthDB")
.then(()=>{
    console.log("DB connected successfully")
})

app.use(cookie())

app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))

const seckretKey="RTYU8765RTYU"

app.use(express.json())

app.post('/signup',async(req,res)=>{
    try {
        
        const {username,password}=req.body

        const encryptpass=await bcrypt.hash(password,5)

        const addData=Auth.insertOne({username,password:encryptpass})
        if(addData){
            res.status(200).json({message:"user account crated successfully"})
        }
    } catch (error) {
        res.status(500).json({message:'internal server error'})
    }
})

app.post('/signin',async(req,res)=>{
    try {
        const {username,password}=req.body

        const getUserData=await Auth.find({username})


        if(getUserData.length==0){
            return res.status(400).json({message:'invalid username'})
        }

        const pass=getUserData[0].password

        const verify=await bcrypt.compare(password,pass)

        
        if(!verify){
            return res.status(400).json({message:"invalid password"})
        }

        const token=jwt.sign({username,password},seckretKey)

        res.cookie("token",token)
    

        res.status(200).json({message:'welcome home'})

    } catch (error) {
         res.status(500).json({message:'internal server error'})
    }
})

const Authmid=async(req,res,next)=>{
    try {
        const token=req.cookies.token
        if(!token){
            return res.status(400).json({message:'token not defined'})
        }
        const verified=await jwt.verify(token,seckretKey)

        if(!verified){
            return res.status(400).json({message:'token cant verify'})
        }

        next()
    } catch (error) {
        console.log(error)
    }
}

app.get('/getData',Authmid,(req,res)=>{
    res.status(200).json({message:"welcome homepage"})
})

app.listen(8080,()=>{
    console.log("server is running")
})