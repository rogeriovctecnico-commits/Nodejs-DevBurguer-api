import bcrypt from "bcryptjs";
import * as Yup from "yup";
import User from "../models/User.js";

class UserController {
	async store(request, response) {
		// Schema de validação
		const schema = Yup.object({
			name: Yup.string().required(),
			email: Yup.string().email().required(),
			password: Yup.string().min(6).required(), // aqui deve ser "password"
			admin: Yup.boolean(),
		});

		try {
			schema.validateSync(request.body, { abortEarly: false, strict: true });
		} catch (err) {
			console.error(err);
			return response
				.status(400)
				.json({ error: "Validação falhou", messages: err.errors });
		}

		try {
			const { name, email, password, admin } = request.body;

			// Verifica se já existe usuário com o mesmo email
			const existingUser = await User.findOne({
				where: {
					email,
				},
			});

			if (existingUser) {
				return response.status(400).json({
					error: "Email já cadastrado",
				});
			}

			// Gera o hash da senha
			const password_hash = await bcrypt.hash(password, 8);

			// Cria o usuário
			const user = await User.create({
				name,
				email,
				password_hash,
				admin: admin || false, // define admin como false por padrão
			});

			return response.status(201).json({
				id: user.id,
				name: user.name,
				email: user.email,
				admin: user.admin,
			});
		} catch (err) {
			console.error(err);
			return response.status(400).json({ error: "Erro ao criar usuário" });
		}
	}
}

export default new UserController();
