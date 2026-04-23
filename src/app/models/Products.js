/**
 * Product.js
 * -----------
 * Modelo Sequelize que representa a tabela "products" no banco de dados.
 *
 * Funcionalidades:
 * - Define os campos e tipos de dados de um produto (id, nome, preço, descrição, categoria, disponibilidade, caminho da imagem).
 * - Configurações de chave primária, auto incremento e valores padrão.
 * - Permite integração com o Sequelize para operações de CRUD.
 *
 * Dependências:
 * - sequelize: ORM utilizado para mapear tabelas e colunas.
 *
 * Estrutura da tabela:
 * - id (INTEGER, PK, autoIncrement)
 * - name (STRING, obrigatório)
 * - price (DECIMAL, obrigatório)
 * - description (TEXT, opcional)
 * - category (STRING, opcional)
 * - available (BOOLEAN, padrão true)
 * - path (STRING, opcional, usado para armazenar nome do arquivo de imagem)
 */
/** bioe-ignore-all lint/complexity/noThisInStatic: <explanation> */
import DataTypes, { Model } from "sequelize"; // Importa tipos de dados e classe base Model

class Product extends Model {
	// Método init inicializa o modelo com os campos e configurações
	static init(sequelize) {
		super.init(
			{
				// ID do produto: chave primária, auto incremento
				id: {
					type: DataTypes.INTEGER,
					primaryKey: true,
					autoIncrement: true,
				},

				// Nome do produto: obrigatório
				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},

				// Preço do produto: decimal com 2 casas, obrigatório
				price: {
					type: DataTypes.DECIMAL(10, 2),
					allowNull: false,
				},

				// Descrição do produto: opcional
				description: {
					type: DataTypes.TEXT,
					allowNull: true,
				},

				// Categoria do produto: opcional
				category: {
					type: DataTypes.STRING,
					allowNull: true,
				},

				// Disponibilidade: booleano, padrão true
				available: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
					defaultValue: true,
				},

				// Caminho da imagem (nome do arquivo): opcional
				path: {
					type: DataTypes.STRING,
					allowNull: true,
				},
			},
			{
				sequelize, // Conexão com o banco
				tableName: "products", // Nome da tabela
				underscored: true, // Usa snake_case para colunas
			},
		);
	}
}

export default Product; // Exporta o modelo para uso em controllers e rotas
