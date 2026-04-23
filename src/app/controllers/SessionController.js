/**
 * SessionController.js
 * ---------------------
 * Responsável pelo processo de autenticação (login) de usuários.
 *
 * Funcionalidades:
 * - Valida os dados recebidos (email e senha) usando Yup.
 * - Verifica se o usuário existe no banco de dados.
 * - Compara a senha informada com o hash armazenado usando bcrypt.
 * - Gera um token JWT assinado com a chave secreta definida no .env.
 * - Retorna os dados do usuário autenticado junto com o token.
 *
 * Dependências:
 * - bcryptjs: para comparar senhas criptografadas.
 * - jsonwebtoken: para gerar tokens JWT.
 * - Yup: para validação de dados de entrada.
 * - User (Sequelize model): para buscar usuários no banco.
 *
 * Rota associada:
 * - POST /sessions → chama o método store()
 */

import bcrypt from "bcryptjs"; // Biblioteca para comparar senhas criptografadas
import jwt from "jsonwebtoken"; // Biblioteca para gerar e validar tokens JWT
import Yup from "yup"; // Biblioteca para validação de dados
import User from "../models/User.js"; // Modelo de usuário (ORM Sequelize)

class SessionController {
	// Método principal que trata o login
	async store(request, response) {
		// 1. Define o esquema de validação dos dados recebidos
		const schema = Yup.object({
			email: Yup.string().email().required(), // email válido e obrigatório
			password: Yup.string().min(6).required(), // senha com mínimo de 6 caracteres
		});

		// 2. Valida os dados enviados no corpo da requisição
		const isValid = await schema.isValid(request.body, {
			abortEarly: false, // retorna todos os erros de uma vez
			strict: true, // valida exatamente conforme o esquema
		});

		// 3. Função auxiliar para retornar erro de email/senha
		const emailOrPasswordIncorrect = () => {
			return response.status(400).json({ error: "Email ou senha incorretos" });
		};

		// 4. Se os dados não forem válidos, retorna erro
		if (!isValid) {
			return emailOrPasswordIncorrect();
		}

		// 5. Extrai email e senha do corpo da requisição
		const { email, password } = request.body;

		// 6. Busca usuário no banco pelo email
		const existingUser = await User.findOne({
			where: { email },
		});

		// 7. Se não encontrar usuário, retorna erro
		if (!existingUser) {
			return emailOrPasswordIncorrect();
		}

		// 8. Compara a senha informada com o hash armazenado
		const isPasswordValid = await bcrypt.compare(
			password,
			existingUser.password_hash,
		);

		// 9. Se a senha não for válida, retorna erro
		if (!isPasswordValid) {
			return emailOrPasswordIncorrect();
		}

		// 10. Gera token JWT com id do usuário e chave secreta
		const token = jwt.sign({ id: existingUser.id }, process.env.JWT_SECRET, {
			expiresIn: "7d",
		});

		// Logs para debug (opcional)
		console.log("Token gerado:", token);
		console.log("Chave secreta : ", process.env.JWT_SECRET);

		// 11. Retorna resposta de sucesso com dados do usuário e token
		return response.status(200).json({
			ok: true,
			id: existingUser.id,
			name: existingUser.name,
			email: existingUser.email,
			token: token,
		});
	}
}

export default new SessionController(); // Exporta instância da classe
