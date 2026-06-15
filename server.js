const sequelize = require('./src/database/dbConnection');
const app = require('./src/app');

async function start() {
    try {
        await sequelize.sync();

        console.log('✅ Tabelas sincronizadas');

        const PORT = 3000;

        app.listen(PORT, () => {
            console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (err) {
        console.error('❌ Erro ao sincronizar o banco:', err);
    }
}

start();