/**
 * index.js (Database)
 * --------------------
 * Responsável por inicializar a conexão com o banco de dados usando Sequelize.
 *
 * Funcionalidades:
 * - Cria a instância de conexão com base nas configurações do arquivo database.js.
 * - Inicializa os modelos (User e Product) para que possam ser usados na aplicação.
 * - Centraliza a configuração de ORM, permitindo que os controllers e rotas utilizem os modelos.
 *
 * Dependências:
 * - sequelize: ORM para mapear tabelas e colunas.
 * - User: modelo de usuários.
 * - Product: modelo de produtos.
 * - databaseConfig: arquivo de configuração do banco.
 */

import { Sequelize } from "sequelize"; // Importa a classe Sequelize
import Product from "../app/models/Products.js"; // Modelo de Produto
import User from "../app/models/User.js"; // Modelo de Usuário
import databaseConfig from "../config/database.cjs"; // Configuração do banco
import Category from "../app/models/Category.js";

// Lista de modelos que serão inicializados
const models = [User, Product, Category];

class Database {
	constructor() {
		// Cria a instância de conexão com o banco usando as configs
		this.connection = new Sequelize(databaseConfig);

		// Inicializa os modelos
		this.init();
	}

	init() {
		// Percorre cada modelo e chama seu método init passando a conexão
		models.forEach((model) => {
			model.init(this.connection);
		});

		models.forEach((model) => {
			if (typeof model.associate === "function") {
				model.associate(this.connection.models);
			}
		});
	}
}

// Exporta uma instância única da classe Database
export default new Database();
