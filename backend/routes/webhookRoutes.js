const express = require('express');
const router = express.Router();
const crypto = require('crypto');

router.post('/shopify/product-update', (req, res) => {
    const hmac = req.get('X-Shopify-Hmac-Sha256');
    const secret = process.env.SHOPIFY_WEBHOOK_SECRET;

    // Validación de seguridad
    const generatedHash = crypto
        .createHmac('sha256', secret)
        .update(req.rawBody, 'utf8')
        .digest('base64');

    if (generatedHash !== hmac) {
        return res.status(401).send('Unauthorized');
    }

    console.log('Webhook de Shopify procesado con éxito:', req.body.title);
    res.status(200).send('OK');
});

module.exports = router;