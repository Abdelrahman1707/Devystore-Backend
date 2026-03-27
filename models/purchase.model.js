const mongoose = require('mongoose');
const purchaseSchema=new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    Quantity:{
        type:Number,
        default:1
    },
    price:{
        type:Number,
        required:true
    },
    purchasedAt:{
        type:Date,
        default:Date.now
    }
    
},{
    timestamps:true,
})

module.exports = mongoose.model('Purchase',purchaseSchema);