
const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    console.error(`[ERROR] ${err.stack}`);

    if (err.response) {
        return res.status(err.response.status).json({
            success: false,
            error: `External Service Error: ${err.response.data.message || 'API externa falló'}`,
            details: err.response.data
        });
    }

    if (err.request) {
        return res.status(502).json({
            success: false,
            error: 'Bad Gateway: No se pudo obtener respuesta del servicio externo (Shopify/DummyJSON).'
        });
    }

    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Server Error',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = errorHandler;