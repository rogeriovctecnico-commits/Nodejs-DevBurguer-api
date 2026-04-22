import bcrypt from "bcryptjs";
import Yup from "yup";
import User from "../models/User.js";

class SessionController {
	async store(request, response) {
		const schema = Yup.object({
			email: Yup.string().email().required(),
			password: Yup.string().min(6).required(),
		});

		const isValid = await schema.isValid(request.body, {
			abortEarly: false,
			strict: true,
		});

		const emailOrPasswordIncorrect = () => {
			return response.status(400).json({ error: "Email ou senha incorretos" });
		};

		if (!isValid) {
			return emailOrPasswordIncorrect();
		}

		const { email, password } = request.body;

		// Verifica se já existe usuário com o email fornecido
		const existingUser = await User.findOne({
			where: {
				email,
			},
		});

		if (!existingUser) {
			return emailOrPasswordIncorrect();
		}

		const isPasswordValid = await bcrypt.compare(
			password,
			existingUser.password_hash,
		);

		if (!isPasswordValid) {
			return emailOrPasswordIncorrect();
		}

		return response.status(200).json({
			ok: true,
			id: existingUser.id,
			name: existingUser.name,
			email: existingUser.email,
		});
	}
}
export default new SessionController();
