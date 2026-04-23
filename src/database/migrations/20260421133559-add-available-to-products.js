/**
 * 20260423-create-products.js
 * ----------------------------
 * Migration Sequelize responsável por criar a tabela "products".
 *
 * Funcionalidades:
 * - Cria a tabela "products" com os campos necessários para cadastro de produtos.
 * - Define tipos de dados, chaves primárias, valores padrão e restrições.
 * - Permite desfazer a operação removendo a tabela (método down).
 *
 * Estrutura da tabela:
 * - id (INTEGER, PK, autoIncrement)
 * - name (STRING, obrigatório)
 * - price (DECIMAL, obrigatório)
 * - description (TEXT, opcional)
 * - category (STRING, opcional)
 * - available (BOOLEAN, obrigatório, padrão true)
 * - path (STRING, opcional, usado para armazenar nome do arquivo de imagem)
 * - created_at (DATE, obrigatório)
 * - updated_at (DATE, obrigatório)
 *
 * Dependências:
 * - sequelize-cli: ferramenta para rodar migrations.
 */

 /** @type {import('sequelize-cli').Migration} */
module.exports = {
  // Método executado ao aplicar a migration (criação da tabela)
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("products", {
      // ID do produto: chave primária, auto incremento
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },

      // Nome do produto: obrigatório
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      // Preço do produto: decimal com 2 casas, obrigatório
      price: {
        type: Sequelize.DECIMAL(10, 2), // corrigido para DECIMAL
        allowNull: false,
      },

      // Descrição do produto: opcional
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      // Categoria do produto: opcional
      category: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Disponibilidade: booleano, obrigatório, padrão true
      available: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true, // campo que faltava
      },

      // Caminho da imagem (nome do arquivo): opcional
      path: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Data de criação do registro
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },

      // Data de atualização do registro
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  // Método executado ao desfazer a migration (remove a tabela)
  async down(queryInterface) {
    await queryInterface.dropTable("products");

    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  },
};
