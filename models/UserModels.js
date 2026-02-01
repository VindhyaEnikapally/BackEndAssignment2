import {Schema,model} from 'mongoose'

//create user schema (username,password,age)
const userSchema=new Schema({
    username:{
        type:String,
        required:[true,"UserName is Required"],  //true means required property is enabled
        minLength:[4,"Minimum length should be 4"],
        maxLength:[6,"Maximum length exceeded"]
    },
    password:{
        type: String,
        required:[true,"password is required"]
    },
    age:{
        type:Number,
        required:[true,"age is required"],
        min:[18,"Age should be above 18"],
        max:[25,"Age should be less than 25"]
    },
},{
    strict:"throw",
    timestamps:true //attaches 2 time stamps for doc i.e, created date and updated date
});

//create user model with that schema
export const UserModel = model("user",userSchema)