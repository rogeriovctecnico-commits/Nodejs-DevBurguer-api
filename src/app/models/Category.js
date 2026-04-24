import { Model, DataTypes } from "sequelize";

class Category extends Model {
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
					unique: true,
				},
			},
			{
				sequelize,
				tableName: "categories",
				underscored: true,
			},
		);
	}

	static associate(models) {
		this.hasMany(models.Product, {
			foreignKey: "category_id",
			as: "products",
		});
	}
}

export default Category;
