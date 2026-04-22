export default {
	dialect: "postgres",
	host: process.env.DB_HOST || "localhost",
	port: process.env.DB_PORT || 5433,
	username: process.env.DB_USER || "admin",
	password: process.env.DB_PASS || "admin1234",
	database: process.env.DB_NAME || "devburguer",

	define: {
		timestamps: true,
		underscored: true,
		underscoredAll: true,
	},
};
