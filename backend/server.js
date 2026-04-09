require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', productRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message || 'Error interno del servidor' });
});

app.listen(PORT, () => {
    console.log(`Backend corriendo en http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('API de catálogo funcionando. Usar /api/products para obtener los datos.');
});

// server.js
const express = require('express');
const productRoutes = require('./routes/products');
const webhookRoutes = require('./routes/webhookRoutes');

app.use(express.json({
    verify: (req, res, buf) => { req.rawBody = buf; }
}));

app.use('/api/webhooks', webhookRoutes); 