// scripts/setupDatabase.js
const { Pool } = require('pg');
require('dotenv').config();

async function setupDatabase() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    console.log('⚙️ Configurando banco de dados...');

    // Criar tabela com coluna lowest_price
    await pool.query(`
      CREATE TABLE IF NOT EXISTS information_clients (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        data DATE NOT NULL,
        origem VARCHAR(100) NOT NULL,
        destino VARCHAR(100) NOT NULL,
        telefone VARCHAR(20) NOT NULL,
        lowest_price NUMERIC,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Inserir dados de exemplo
    await pool.query(`
      INSERT INTO information_clients (nome, data, origem, destino, telefone) 
      VALUES 
        ('Matheus Andrade Pinto Ferreira', '2026-12-25', 'RIO', 'PAR', '21969207999'),
        ('Matheus Andrade Pinto Ferreira', '2025-11-14', 'RIO', 'BSB', '21969207999')
      ON CONFLICT DO NOTHING
    `);

    console.log('✅ Banco de dados configurado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao configurar banco de dados:', error);
  } finally {
    await pool.end();
  }
}

// 👉 Exporta a função para ser usada em outros arquivos
module.exports = setupDatabase;

// 👉 Executa apenas se rodar diretamente: node scripts/setupDatabase.js
if (require.main === module) {
  setupDatabase();
}
