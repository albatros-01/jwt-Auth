const mongoose=require('mongoose')

const Authshema=mongoose.Schema({
    username:String,
    password:String
})


const Auths=mongoose.model("auths",Authshema)

module.exports=Auths