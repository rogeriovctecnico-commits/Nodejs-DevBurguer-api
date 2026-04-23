/**
 * database.js
 * ------------
 * Configuração de conexão do Sequelize com banco de dados Postgres.
 *
 * Funcionalidades:
 * - Define parâmetros de conexão (dialeto, host, porta, usuário, senha, nome do banco).
 * - Permite sobrescrever valores via variáveis de ambiente (.env).
 * - Configura opções globais para os modelos (timestamps, snake_case).
 *
 * Dependências:
 * - Postgres: banco de dados relacional utilizado.
 * - Sequelize: ORM para mapear tabelas e colunas.
 *
 * Estrutura:
 * - dialect: tipo de banco (postgres).
 * - host: endereço do servidor.
 * - port: porta de conexão.
 * - username: usuário do banco.
 * - password: senha do banco.
 * - database: nome do banco.
 * - define: opções globais aplicadas a todos os modelos.
 */

/**
 * config/database.cjs
 * -------------------
 * Configuração do Sequelize em CommonJS (CJS).
 * Esse formato é exigido pelo Sequelize CLI para rodar migrations.
 */

module.exports = {
	// Dialeto do banco de dados (Postgres)
	dialect: "postgres",

	// Host do banco: usa variável de ambiente ou "localhost" como padrão
	host: process.env.DB_HOST || "localhost",

	// Porta de conexão: usa variável de ambiente ou 5433 como padrão
	port: process.env.DB_PORT || 5433,

	// Usuário do banco: usa variável de ambiente ou "admin" como padrão
	username: process.env.DB_USER || "admin",

	// Senha do banco: usa variável de ambiente ou "admin1234" como padrão
	password: process.env.DB_PASS || "admin1234",

	// Nome do banco: usa variável de ambiente ou "devburguer" como padrão
	database: process.env.DB_NAME || "devburguer",

	// Configurações globais aplicadas a todos os modelos
	define: {
		timestamps: true, // Cria automaticamente campos created_at e updated_at
		underscored: true, // Usa snake_case em vez de camelCase
		underscoredAll: true, // Aplica snake_case em todos os nomes de atributos
	},
};
