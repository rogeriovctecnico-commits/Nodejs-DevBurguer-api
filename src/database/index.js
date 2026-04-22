import { Sequelize } from "sequelize";
import Product from "../app/models/Products.js";
import User from "../app/models/User.js";
import databaseConfig from "../config/database.js";

const models = [User, Product];
class Database {
	constructor() {
		this.connection = new Sequelize(databaseConfig); // cria a instância
		this.init();
	}

	init() {
		models.map((model) => model.init(this.connection)); // inicializa cada model com a conexão
	}
}

export default new Database();
