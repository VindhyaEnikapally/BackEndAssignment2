import exp from 'express'
import { productModel } from '../models/ProductModels.js'
export const prodApp=exp.Router()

//user API Routes
//create product
prodApp.post('/products',async(req,res)=>{
    //get new product from request
    let newProd=req.body;
    let newProdDoc=new productModel(newProd)
    //save in db
    await newProdDoc.save()
    //send response
    res.status(201).json({message:"Product created"})
})
//read product
prodApp.get('/products',async(req,res)=>{
    //read products from db
    let products=await productModel.find()
    //send res
    res.status(200).json({message:"products",payload:products})

})

//read product by productId
prodApp.get("/products/:id",async(req,res)=>{
    //get proId from url param
    let proId=req.params.id;
    //find product in DB
    let prodObj=await productModel.findById(proId)
    //send res
    res.status(200).json({message:"products",payload:prodObj})
})
//update product
prodApp.put("/products/:id",async(req,res)=>{
    //get productId from url params
    let proId=req.params.id
    //get modified product from req
    let modifiedProduct=req.body
    //make update
    let latestProduct=await productModel.findByIdAndUpdate(proId,{$set:{...modifiedProduct}},{new:true})
    //send res
    res.status(200).json({message:"Product modified",payload:latestProduct})
})

//delete product
prodApp.delete("/products/:id",async(req,res)=>{
    //get proID from url params
    let proID=req.params.id;
    //delete product by id
    let deletedProduct = await productModel.findByIdAndDelete(proID)
    res.status(200).json({message:"product removed",payload:deletedProduct})
})