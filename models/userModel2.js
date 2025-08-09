const mongoose = require('mongoose')


const userSchema2 = new mongoose.Schema({
    name : String,
    email : {
        type : String,
        unique : true,
        required : true
    },
    password : String,
    profilePic : String,
    role : String,
},{
    timestamps : true
})


const userModel2 =  mongoose.model("user2",userSchema2)


module.exports = userModel2