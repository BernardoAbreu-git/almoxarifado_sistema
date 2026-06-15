const { Sequelize } = require('sequelize');

const banco = new Sequelize('sistema_almoxarifadoDB', 'root', 'senai', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306,
    logging: false,
});

async function setup() {
    try {
        // Conecta sem selecionar banco
        const temp = new Sequelize('', 'root', 'senai', {
            host: 'localhost',
            dialect: 'mysql',
            port: 3306,
            logging: false
        });

        await temp.authenticate();

        await temp.query(`
            CREATE DATABASE IF NOT EXISTS sistema_almoxarifadoDB
        `);

        console.log('✅ Banco criado/verificado');

        await temp.close();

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