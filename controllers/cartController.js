const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId;
        let cart = await Cart.findOne({ userId }).populate('items.itemId');
        if (!cart) cart = { userId, items: [] }; // return empty if no cart
        res.json(cart);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.addToCart = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId;
        const { itemId, name, quantity } = req.body;

        let cart = await Cart.findOne({ userId });
        if (!cart) cart = new Cart({ userId, items: [] });

        const existingItem = cart.items.find(i => i.itemId.toString() === itemId);
        if (existingItem) {
            existingItem.quantity += quantity || 1;
        } else {
            cart.items.push({ itemId, name, quantity: quantity || 1 });
        }

        cart.updatedAt = Date.now();
        await cart.save();

        res.json(cart);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId;
        const { itemId } = req.body;

        let cart = await Cart.findOne({ userId });
        if (!cart) return res.status(404).json({ error: 'Cart not found' });

        cart.items = cart.items.filter(i => i.itemId.toString() !== itemId);
        cart.updatedAt = Date.now();
        await cart.save();

        res.json(cart);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.clearCart = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId;
        await Cart.findOneAndDelete({ userId });
        res.json({ message: 'Cart cleared' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};
