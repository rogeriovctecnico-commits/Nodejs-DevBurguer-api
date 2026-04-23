import * as Yup from "yup";
import Category from "../models/Category.js";

class CategoryController {
	async store(req, res) {
		// 1. Define o esquema de validação
		const schema = Yup.object({
			name: Yup.string().required("Name is required"),
		});

		// 2. Valida os dados recebidos
		try {
			await schema.validate(req.body, { abortEarly: false });
		} catch (err) {
			return res
				.status(400)
				.json({ error: "Validation failed", messages: err.errors });
		}

		// 3. Extrai o campo name
		const { name } = req.body;

		const existingCategory = await Category.findOne({
			where: {
				name,
			},
		});
		if (existingCategory) {
			return res.status(400).json({
				error: "category already exists",
			});
		}

		// 4. Cria a categoria no banco
		const newCategory = await Category.create({ name });

		// 5. Retorna a categoria criada
		return res.status(201).json(newCategory);
	}

	async index(_req, res) {
		const categories = await Category.findAll();
		return res.status(200).json(categories);
	}
}

export default new CategoryController();
