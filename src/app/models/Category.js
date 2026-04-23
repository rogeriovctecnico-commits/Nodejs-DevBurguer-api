import { Model, DataTypes } from "sequelize";

class Category extends Model {
	static init(sequelize) {
		super.init(
			{
				name: {
					type: DataTypes.STRING,
					allowNull: false,
					unique: true,
				},
			},
			{
				sequelize,
				tableName: "categories",
				underscored: true, // usa snake_case (created_at, updated_at)
			},
		);
	}
}

export default Category;
