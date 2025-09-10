// service/DatabaseService.js
const { Pool } = require('pg');
require('dotenv').config();

// Importa a função de setup, mas NÃO executa ela aqui para evitar duplicação
const setupDatabase = require('../scripts/setupDatabase');

class DatabaseService {
  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  /**
   * Inicializa o banco (roda o setupDatabase)
   */
  async initialize() {
    try {
      await setupDatabase(); // usa o script de setup
      console.log('✅ Banco de dados inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar banco de dados:', error);
      throw error;
    }
  }

  async addClient(clientData) {
    const { nome, data, origem, destino, telefone } = clientData;
    try {
      const result = await this.pool.query(
        'INSERT INTO information_clients (nome, data, origem, destino, telefone) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [nome, data, origem, destino, telefone]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Erro ao adicionar cliente:', error);
      throw error;
    }
  }

  async getClients() {
    try {
      const result = await this.pool.query(
        'SELECT * FROM information_clients ORDER BY created_at DESC'
      );
      return result.rows;
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      throw error;
    }
  }

  async updateLowestPrice(id, newPrice) {
    try {
      const result = await this.pool.query(
        'UPDATE information_clients SET lowest_price = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
        [newPrice, id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Erro ao atualizar menor preço:', error);
      throw error;
    }
  }
}

module.exports = DatabaseService;
