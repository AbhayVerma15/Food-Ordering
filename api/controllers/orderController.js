const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const axios = require("axios"); 

module.exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;
        const userId = req.user.id || req.user.userId;

        if (!items || items.length === 0) {
            return res.json({ error: 'Cart is empty' });
        }

        const itemIds = items.map(item => item.itemId);
        const menuItems = await MenuItem.find({ _id: { $in: itemIds } });

        if (menuItems.length !== itemIds.length) {
            return res.json({ error: 'Invalid items in cart' });
        }

        const total = menuItems.reduce((sum, item) => sum + item.price, 0);

        const order = new Order({ userId, items, total });
        await order.save();

        try {
            const redisPublisher = req.app.locals.redisPublisher;
            await redisPublisher.publish(
                "order_updates",
                JSON.stringify({
                    type: "NEW_ORDER",
                    orderId: order._id,
                    userId,
                    total
                })
            );
        } catch (pubErr) {
            console.log("Redis publish error:", pubErr);
        }

        try {
            const response = await axios.post(
                req.app.locals.microservices.location + "/estimate",
                { userId }
            );

            order.estimatedTime = response.data.eta;
            await order.save();
        } catch (locErr) {
            console.log("Location service offline");
        }

        res.json({ message: 'Order placed successfully', order });

    } catch (err) {
        console.error(err);
        res.json({ error: 'Server error' });
    }
};

module.exports.getOrders = async (req, res) => {
    try {
        const userId = req.user.id || req.user.userId;

        const orders = await Order.find({ userId })
            .populate('items.itemId')
            .populate('userId', 'username');

        res.json(orders);
    } catch (err) {
        console.error(err);
        res.json({ error: 'Server error' });
    }
};
