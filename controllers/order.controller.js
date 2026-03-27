const Order = require('../models/order.model');
const Cart = require('../models/cart.model');
const Product = require('../models/products.model');

exports.createOrder = async (req, res) => {
    try {
        const userId = req.user._id;
        const { shippingAddress } = req.body;

        const cart = await Cart.findOne({ user: userId }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // 1. Verify all items have enough stock
        for (const item of cart.items) {
            if (item.quantity > item.product.stock) {
                return res.status(400).json({ 
                    message: `Insufficient stock for product: ${item.product.name}. Only ${item.product.stock} left.` 
                });
            }
        }

        // 2. Calculate price and decrease stock
        let totalPrice = 0;
        const orderItems = [];

        for (const item of cart.items) {
            totalPrice += item.product.price * item.quantity;
            item.product.stock -= item.quantity;
            await item.product.save();

            orderItems.push({
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            });
        }

        const order = new Order({
            user: userId,
            items: orderItems,
            totalPrice,
            shippingAddress,
            status: 'pending'
        });

        await order.save();

        // 3. Clear cart
        cart.items = [];
        await cart.save();

        res.status(201).json({ message: 'Order placed successfully', data: order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const userId = req.user._id;
        const orders = await Order.find({ user: userId }).populate('items.product').sort({ createdAt: -1 });
        res.status(200).json({ data: orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email').populate('items.product').sort({ createdAt: -1 });
        res.status(200).json({ data: orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        if (!['pending', 'accepted', 'delivered', 'cancelled'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({ message: `Order status updated to ${status}`, data: order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.cancelOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const userId = req.user._id;

        const order = await Order.findOne({ _id: orderId, user: userId }).populate('items.product');
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.status !== 'pending') {
            return res.status(400).json({ message: 'Only pending orders can be cancelled' });
        }

        // Restock items
        for (const item of order.items) {
            if (item.product) {
                item.product.stock += item.quantity;
                await item.product.save();
            }
        }

        order.status = 'cancelled';
        await order.save();

        res.status(200).json({ message: 'Order cancelled successfully', data: order });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
