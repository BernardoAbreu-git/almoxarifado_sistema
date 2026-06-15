const express = require('express');

const app = express();

const systemRoutes = require('./routes/systemRoutes');

app.use(express.json());

app.use(productRoutes);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Sistema do Almoxarifado funcionando'
    });
});

module.exports = app;   