import exp from 'express'
import {userApp} from './APIs/UserAPI.js'
import {connect} from 'mongoose'
import { prodApp } from './APIs/ProductAPI.js';
const app=exp()
 const port=4000;

//connect to database (mongoose can pluralise)
async function  connectDB(){
    try{
    await connect("mongodb://localhost:27017/anuragdb2")
    console.log("Db connected success")
    //Assign port
    app.listen(port,()=>console.log("Server listening on port 4000.."))
    } catch(err){
        console.log("Err in DB connection:",err)
    }
}
connectDB()
//body middlewares
app.use(exp.json())
//if path starts with /user-api, forward request to userApp 
app.use('/user-api',userApp)
app.use('/prod-api',prodApp)
/*Assign port
const port=4000;
app.listen(port,()=>console.log("Server listening on port 4000.."))
*/

//error handling middleware

//it should be at the end of the file (else all the45`1 requests are processed)
function errorHandler(err,req,res,next){ //default error handler of the middleware
    res.json({message:"error",reason:err})
}
app.use(errorHandler)

//or
/*
app.use((err,req,res,next)=>{
    res.status(500).json({message:"error",reason:err})
})
*/