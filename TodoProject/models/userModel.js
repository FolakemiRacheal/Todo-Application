const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        require: true,
    },
     email: {
        type: String,
        require: true,
    },
    password:{
        type: String,
        require:true
    },
    todo: 
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'todo' 
        }

});

const userModel = mongoose.model('user', userSchema)
module.exports = userModel