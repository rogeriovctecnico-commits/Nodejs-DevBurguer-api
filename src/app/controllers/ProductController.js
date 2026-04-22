// biome-ignore assist/source/organizeImports: <explanation>
import * as Yup from "yup";
import Product from "../models/Products.js";
import express from "express";

const app = express();
app.use("/files", express.static("uploads"));

class ProductController {
	async store(req, res) {
		const schema = Yup.object({
			name: Yup.string().required(),
			price: Yup.number()
				.transform((_, originalValue) => Number(originalValue))
				.positive()
				.required(),
			description: Yup.string().optional(),
			category: Yup.string().optional(),
			available: Yup.boolean().default(true),
			path: Yup.string().optional(),
		});

		try {
			await schema.validate(req.body, { abortEarly: false, strict: false });
		} catch (err) {
			return res
				.status(400)
				.json({ error: "Validação falhou", messages: err.errors });
		}

		const { name, price, description, category, available } = req.body;
		const { filename } = req.file || {};

		const newProduct = await Product.create({
			name,
			price,
			description,
			category,
			available,
			path: filename,
		});

		return res.status(201).json(newProduct);
	}
}

export default new ProductController();
