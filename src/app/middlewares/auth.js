/**
 * app/middlewares/auth.js
 * ------------------------
 * Middleware para validar tokens JWT em rotas privadas.
 */

import jwt from "jsonwebtoken";

export default (req, res, next) => {
	const authHeader = req.headers.authorization;

	if (!authHeader) {
		return res.status(401).json({ error: "Token não fornecido" });
	}

	// O formato esperado é: "Bearer token"
	const [, token] = authHeader.split(" ");

	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = decoded.id; // adiciona o id do usuário na requisição
		return next();
	} catch (_err) {
		return res.status(401).json({ error: "Token inválido" });
	}
};
