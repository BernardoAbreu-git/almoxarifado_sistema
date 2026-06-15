require('dotenv').config();

const app = require('./src/app');
const banco = require('./src/database/dbConnection');

const PORT = 3000;

banco.setup();

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
});