const shopifyClient = require('../config/shopify');

exports.getProcessedShopifyProducts = async () => {
    try {
        const response = await shopifyClient.get('/products.json');
        
        return response.data.products.map(p => {
            const mainVariant = p.variants[0]; 
            const price = parseFloat(mainVariant.price);
            const stock = mainVariant.inventory_quantity;

            return {
                id: p.id,
                title: p.title,
                brand: p.vendor, // En Shopify 'vendor' equivale a 'brand'
                category: p.product_type,
                stock: stock,
                finalPrice: parseFloat((price * 1.16).toFixed(2)),
                isLowStock: stock < 10
            };
        }).sort((a, b) => b.finalPrice - a.finalPrice);
    } catch (error) {
        throw new Error('Error al conectar con la API de Shopify');
    }
};