const MenuItem = require('../models/MenuItem');

module.exports.getMenu = async function(req, res){
    try {
        const menu = await MenuItem.find();
        res.json(menu);
    } catch(err){
        res.status(500).json({ msg: 'Server error' });
    }
};
