/**
 * User.js
 * --------
 * Modelo Sequelize que representa a tabela "users" no banco de dados.
 *
 * Funcionalidades:
 * - Define os campos e tipos de dados de um usuário (id, nome, email, senha, admin).
 * - Configurações de chave primária, valores padrão e unicidade.
 * - Permite integração com o Sequelize para operações de CRUD.
 *
 * Dependências:
 * - sequelize: ORM utilizado para mapear tabelas e colunas.
 *
 * Estrutura da tabela:
 * - id (UUID, PK, gerado automaticamente)
 * - name (STRING, obrigatório)
 * - email (STRING, obrigatório, único)
 * - password_hash (STRING, obrigatório, armazena senha criptografada)
 * - admin (BOOLEAN, padrão false)
 */

import { DataTypes, Model } from "sequelize"; // Importa tipos de dados e classe base Model

class User extends Model {
	// Método init inicializa o modelo com os campos e configurações
	static init(sequelize) {
		Model.init(
			{
				// ID do usuário: chave primária, gerado automaticamente como UUID
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4, // Gera UUID automaticamente
					primaryKey: true,
					allowNull: false,
				},

				// Nome do usuário: obrigatório
				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},

				// Email do usuário: obrigatório e único
				email: {
					type: DataTypes.STRING,
					allowNull: false,
					unique: true,
				},

				// Hash da senha: obrigatório (armazenado após criptografia)
				password_hash: {
					type: DataTypes.STRING,
					allowNull: false,
				},

				// Flag de administrador: booleano, padrão false
				admin: {
					type: DataTypes.BOOLEAN,
					defaultValue: false,
				},
			},
			{
				sequelize, // Conexão com o banco
				tableName: "users", // Nome da tabela
			},
		);
		return this;
	}
}

export default User; // Exporta o modelo para uso em controllers e rotas
