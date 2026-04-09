const axios = require('axios');

const shopifyClient = axios.create({
    baseURL: `https://${process.env.SHOPIFY_STORE_URL}/admin/api/${process.env.API_VERSION}`,
    headers: {
        'X-Shopify-Access-Token': process.env.SHOPIFY_ACCESS_TOKEN,
        'Content-Type': 'application/json'
    }
});

module.exports = shopifyClient;