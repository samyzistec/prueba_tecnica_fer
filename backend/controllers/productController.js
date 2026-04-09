const { fetchAndTransformProducts } = require('../services/productService');

const getProducts = async (req, res, next) => {
    try {
        const products = await fetchAndTransformProducts();
        res.json(products);
    } catch (error) {
        next(error);
    }
};

module.exports = { getProducts };

const shopifyService = require('../services/shopifyService');

exports.getProducts = async (req, res) => {
    try {
        const products = await shopifyService.getProcessedShopifyProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};