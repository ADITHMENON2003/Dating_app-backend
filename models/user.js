const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    password:{
        type:String,
        required:true
    },


    phone:{
        type: String,
        required: true,
        unique: true
    },

    age:Number,

    gender:String,

    location:String,

    bio:{
        type:String,
        default:""
    },

    interests:[String],

    profileImage:{
        type:String,
        default:""
    },

    likes:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],

    matches:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ]

},
{
    timestamps:true
});

module.exports=mongoose.model("User",userSchema);