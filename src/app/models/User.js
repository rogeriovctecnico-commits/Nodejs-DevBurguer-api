import { DataTypes, Model } from "sequelize";

class User extends Model {
	static init(sequelize) {
		Model.init(
			{
				id: {
					type: DataTypes.UUID,
					defaultValue: DataTypes.UUIDV4, // sem isso, o Sequelize não gera
					primaryKey: true,
					allowNull: false,
				},

				name: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				email: {
					type: DataTypes.STRING,
					allowNull: false,
					unique: true,
				},
				password_hash: {
					type: DataTypes.STRING,
					allowNull: false,
				},
				admin: {
					type: DataTypes.BOOLEAN,
					defaultValue: false,
				},
			},
			{
				sequelize,
				tableName: "users",
			},
		);
	}
}

export default User;
