/**
 * 20260423-create-users.js
 * -------------------------
 * Migration Sequelize responsável por criar a tabela "users".
 *
 * Funcionalidades:
 * - Cria a tabela "users" com os campos necessários para autenticação e controle de acesso.
 * - Define tipos de dados, chaves primárias, valores padrão e restrições.
 * - Permite desfazer a operação removendo a tabela (método down).
 *
 * Estrutura da tabela:
 * - id (UUID, PK, gerado automaticamente)
 * - name (STRING, obrigatório)
 * - email (STRING, obrigatório, único)
 * - password_hash (STRING, obrigatório, armazena senha criptografada)
 * - admin (BOOLEAN, padrão false)
 * - created_at (DATE, obrigatório, padrão NOW)
 * - updated_at (DATE, obrigatório, padrão NOW)
 *
 * Dependências:
 * - sequelize-cli: ferramenta para rodar migrations.
 */

 /** @type {import('sequelize-cli').Migration} */
module.exports = {
  // Método executado ao aplicar a migration (criação da tabela)
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      // ID do usuário: chave primária, UUID gerado automaticamente
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: Sequelize.UUIDV4,
      },

      // Nome do usuário: obrigatório
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      // Email do usuário: obrigatório e único
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },

      // Hash da senha: obrigatório (armazenado após criptografia)
      password_hash: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      // Flag de administrador: booleano, padrão false
      admin: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      // Data de criação do registro
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },

      // Data de atualização do registro
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  // Método executado ao desfazer a migration (remove a tabela)
  async down(queryInterface) {
    await queryInterface.dropTable("users");
  },
};
