import exp from 'express'
import { UserModel } from '../models/UserModels.js'
export const userApp=exp.Router()

//user API Routes

//create user
userApp.post('/users',async(req,res)=>{
    //get new user from request
    let newUser=req.body;
    //console.log(newUser)
    let newUserDoc=new UserModel(newUser)
    //console.log(newUserDoc)
    //save in db
    await newUserDoc.save()
    //send response
    res.status(201).json({message:"User created"})
})
//read user
userApp.get('/users',async(req,res)=>{
    //read users from db
    let users=await UserModel.find()
    //send res
    res.status(200).json({message:"users",payload:users})

})

//read user by objectid
userApp.get("/users/:id",async(req,res)=>{
    //get objId from url param
    let objId=req.params.id;
    //find user in DB
    let userObj=await UserModel.findById(objId)
    //send res
    res.status(200).json({message:"User",payload:userObj})
})
//update user
userApp.put("/users/:id",async(req,res)=>{
    //get objectId from url params
    let objId=req.params.id
    //get modified user from req
    let modifiedUser=req.body
    //make update
    let latestUser=await UserModel.findByIdAndUpdate(objId,{$set:{...modifiedUser}},{new:true,runValidators:true})
    //send res
    res.status(200).json({message:"User modified",payload:latestUser})
})
//delete user

userApp.delete("/users/:id",async(req,res)=>{
    //get objID from url params
    let objID=req.params.id;
    //delete user by id
    let deletedUser = await UserModel.findByIdAndDelete(objID)
    res.status(200).json({message:"User removed",payload:deletedUser})
})