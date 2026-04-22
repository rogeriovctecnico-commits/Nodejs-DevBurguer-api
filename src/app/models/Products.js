/** bioe-ignore-all lint/complexity/noThisInStatic: <explanation> */
import DataTypes, { Model } from "sequelize";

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
				category: {
					type: DataTypes.STRING,
					allowNull: true,
				},
				available: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
					defaultValue: true,
				},
				path: {
					type: DataTypes.STRING,
					allowNull: true,
				},
			},
			{
				sequelize,
				tableName: "products",
				underscored: true,
			},
		);
	}
}
export default Product;
