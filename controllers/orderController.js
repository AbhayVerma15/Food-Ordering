const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;
        const userId = req.user.id || req.user.userId; // ✅ handles both cases

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }

        const itemIds = items.map(item => item.itemId);
        const menuItems = await MenuItem.find({ _id: { $in: itemIds } });
        if (menuItems.length !== itemIds.length) {
            return res.status(400).json({ error: 'Invalid items in cart' });
        }

        const total = menuItems.reduce((sum, item) => sum + item.price, 0);

        const order = new Order({ userId, items, total });
        await order.save();

        res.json({ message: 'Order placed successfully', order });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId; // ✅ consistent
        const orders = await Order.find({ userId })
            .populate('items.itemId')
            .populate('userId', 'username');
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};
