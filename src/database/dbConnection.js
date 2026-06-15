const { Sequelize } = require('sequelize');
require('dotenv').config();

const banco = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        port: process.env.DB_PORT,
        logging: false
    }
);

async function setup() {
    try {
        await banco.authenticate();

        console.log('✅ Conectado ao banco');

        await banco.sync({ alter: true });

        console.log('✅ Tabelas sincronizadas');

    } catch (err) {
        console.error('❌ Erro ao conectar:', err);
    }
}

module.exports = banco;
module.exports.setup = setup;