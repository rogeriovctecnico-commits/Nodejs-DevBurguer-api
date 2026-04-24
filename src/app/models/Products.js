import { Model, DataTypes } from "sequelize";

class Product extends Model {
	static init(sequelize) {
		super.init(
			{
				id: {
					type: DataTypes.INTEGER,
					primaryKey: true,
					autoIncrement: true,
				},
				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				price: {
					type: DataTypes.DECIMAL(10, 2),
					allowNull: false,
				},
				description: {
					type: DataTypes.TEXT,
					allowNull: true,
				},
				available: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
					defaultValue: true,
				},
				category_id: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				path: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				url: {
					type: DataTypes.VIRTUAL,
					get() {
						const path = this.getDataValue("path");
						return path ? `http://localhost:3001/files/${path}` : null;
					},
				},
			},
			{
				sequelize,
				tableName: "products",
				underscored: true,
			},
		);
	}

	static associate(models) {
		this.belongsTo(models.Category, {
			foreignKey: "category_id",
			as: "category",
		});
	}
}

export default Product;
