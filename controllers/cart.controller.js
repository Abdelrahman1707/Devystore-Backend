const Cart = require('../models/cart.model');
const Product = require('../models/products.model');

exports.getCart = async (req, res) => {
    try {
        const userId = req.user._id;
        let cart = await Cart.findOne({ user: userId }).populate('items.product');
        if (!cart) {
            cart = await Cart.create({ user: userId, items: [] });
        }
        res.status(200).json({ data: cart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addToCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        let cart = await Cart.findOne({ user: userId });
        if (!cart) {
            cart = new Cart({ user: userId, items: [] });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        const requestQty = quantity || 1;

        if (itemIndex > -1) {
            const newTotalQty = cart.items[itemIndex].quantity + requestQty;
            if (newTotalQty > product.stock) {
                return res.status(400).json({ message: `Insufficient stock. Only ${product.stock} available.` });
            }
            cart.items[itemIndex].quantity = newTotalQty;
        } else {
            if (requestQty > product.stock) {
                return res.status(400).json({ message: `Insufficient stock. Only ${product.stock} available.` });
            }
            cart.items.push({ product: productId, quantity: requestQty });
        }

        await cart.save();
        res.status(200).json({ message: 'Added to cart', data: cart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId } = req.params;

        const cart = await Cart.findOne({ user: userId });
        if (cart) {
            cart.items = cart.items.filter(item => item.product.toString() !== productId);
            await cart.save();
        }
        res.status(200).json({ message: 'Removed from cart', data: cart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateQuantity = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (quantity > product.stock) {
            return res.status(400).json({ message: `Insufficient stock. Only ${product.stock} available.` });
        }

        const cart = await Cart.findOne({ user: userId });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        if (itemIndex > -1) {
            if (quantity <= 0) {
                cart.items.splice(itemIndex, 1);
            } else {
                cart.items[itemIndex].quantity = quantity;
            }
            await cart.save();
            res.status(200).json({ message: 'Quantity updated', data: cart });
        } else {
            res.status(404).json({ message: 'Product not found in cart' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.clearCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const cart = await Cart.findOne({ user: userId });
        if (cart) {
            cart.items = [];
            await cart.save();
        }
        res.status(200).json({ message: 'Cart cleared' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
