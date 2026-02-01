import {Schema,model} from 'mongoose'

//create user schema (username,password,age)
const productSchema=new Schema({
    pid:{
        type:String,
        required:[true,"producId is Required"],  //true means required property is enabled
        minLength:[4,"Minimum length should be 4"],
        maxLength:[10,"Maximum length exceeded"]
    },
    productName:{
        type: String,
        required:[true,"productName is required"]
    },
    price:{
        type:Number,
        required:[true,"price is required"],
        min:[100,"price should be above 100"],
        max:[1000,"price should be less than 1000"]
    },
},{
    strict:"throw",
    timestamps:true //attaches 2 time stamps for doc i.e, created date and updated date
});

//create user model with that schema
export const productModel = model("prod",productSchema)