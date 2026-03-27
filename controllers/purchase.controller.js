const Purchase = require('../models/purchase.model');
const Product = require('../models/products.model');
const mongoose = require('mongoose');

// exports.createPurchase = async (req, res) => {
//     try {
//         const { product, quantity } = req.body;
//         const user = req.user._id;
//         const myProduct = await Product.findById(product);
//         if (!myProduct) {
//             return res.status(404).json({ message: 'Product not found' });
//         }
//         const purchase = await Purchase.create({
//             price: myProduct.price,
//             quantity,
//             user,
//             product
//         });
//         res.status(201).json({ message: 'Purchased successfully', data: purchase });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// }
exports.createPurchase = async (req, res) => {
    const { product, quantity } = req.body;
    const user = req.user._id;
    const session = await mongoose.startSession();
    try {

        session.startTransaction();
        const myProduct = await Product.findOneAndUpdate({_id:product,
            stock:{$gte:quantity}},{$inc:{stock:-quantity}},
            {new:true,session});
            if(!myProduct){
                throw new Error('Product is out of stock')
            }
       const purchase = await Purchase.create([{
        user,quantity, price:myProduct.price,product}],
        {session});
        await session.commitTransaction();
        session.endSession();
        res.status(201).json({ message: 'Purchased successfully', data: purchase });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(500).json({ message: error.message});
    }
}

exports.userPurchases = async (req, res) => {
    const user = req.user._id;
    const purchases = await Purchase.find({ user }).populate('product');
    res.status(200).json({ message: 'User purchases list', data: purchases });
}

exports.purchasesList = async (req, res) => {
    const purchases = await Purchase.find().populate('user','name -_id').populate('product','name -_id');
    res.status(200).json({ message: 'Purchases list', data: purchases });
}