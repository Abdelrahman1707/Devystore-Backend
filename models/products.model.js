const mongoose = require ('mongoose');

const productSchema = new mongoose.Schema({
    name:String,
    desc:String,
    price:Number,
    stock:Number,
    imgURL:String,
    slug:{
        type:String,
        unique:true
    },
}   ,{
        timestamps:true});

module.exports=mongoose.model('Product',productSchema);