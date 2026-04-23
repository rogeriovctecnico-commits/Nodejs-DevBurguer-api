/**
 * config/auth.js
 * ----------------
 * Arquivo de configuração para autenticação JWT.
 *
 * Funcionalidades:
 * - Lê diretamente as variáveis de ambiente definidas no .env.
 * - Define a chave secreta usada para assinar tokens JWT.
 * - Define o tempo de expiração dos tokens.
 *
 * Segurança:
 * - Nenhum valor sensível fica hardcoded no código.
 * - Alterações podem ser feitas apenas no .env sem mexer no código.
 */

export default {
	// Chave secreta usada para assinar/verificar tokens JWT
	secret: process.env.JWT_SECRET,

	// Tempo de expiração do token (ex.: "7d" para 7 dias)
	expiresIn: process.env.JWT_EXPIRES_IN,
};
