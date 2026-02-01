const MenuItem = require('../models/MenuItem');
const { createClient } = require("redis");

const redis = createClient();
redis.connect().catch(err => console.log("Redis cache error:", err));

module.exports.getMenu = async function (req, res) {
    try {
        const cachedMenu = await redis.get("full_menu");

        if (cachedMenu) {
            return res.json(JSON.parse(cachedMenu));
        }

        const menu = await MenuItem.find();

        await redis.set("full_menu", JSON.stringify(menu), { EX: 60 });

        res.json(menu);

    } catch (err) {
        console.log(err);
        res.json({ msg: "Server error" });
    }
};
