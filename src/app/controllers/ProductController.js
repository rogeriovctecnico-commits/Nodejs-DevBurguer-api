/**
 * ProductController.js
 * ---------------------
 * Responsável por gerenciar o cadastro de produtos na aplicação.
 *
 * Funcionalidades:
 * - Valida os dados recebidos (nome, preço, descrição, categoria, disponibilidade, imagem).
 * - Converte valores numéricos corretamente (ex.: preço).
 * - Permite campos opcionais como descrição e categoria.
 * - Recebe arquivo de imagem (filename) e salva o caminho.
 * - Cria um novo registro de produto no banco de dados.
 * - Retorna o produto criado em formato JSON.
 *
 * Dependências:
 * - Yup: para validação dos dados de entrada.
 * - Product (Sequelize model): para persistência no banco de dados.
 * - express: usado para servir arquivos estáticos (uploads).
 *
 * Rota associada:
 * - POST /products → chama o método store()
 **/
// Importa bibliotecas necessárias

import express from "express"; // Framework web
import * as Yup from "yup"; // Validação de dados
import Product from "../models/Products.js"; // Modelo de Produto (Sequelize)
import Category from "../models/Category.js"; // Modelo de Categoria (Sequelize)

// Configura o Express para servir arquivos estáticos da pasta "uploads"
const app = express();
app.use("/files", express.static("uploads"));

class ProductController {
	// Método para cadastrar um novo produto
	async store(req, res) {
		// 1. Define o esquema de validação dos dados do produto
		const schema = Yup.object({
			name: Yup.string().required(), // Nome obrigatório
			price: Yup.number()
				.transform((_, originalValue) => Number(originalValue)) // Converte para número
				.positive() // Deve ser positivo
				.required(), // Obrigatório
			description: Yup.string().optional(), // Campo opcional
			category_id: Yup.number().required(), // Campo obrigatório
			available: Yup.boolean().default(true), // Disponibilidade padrão: true
			path: Yup.string().optional(), // Caminho da imagem opcional
		});

		// 2. Valida os dados recebidos
		try {
			await schema.validate(req.body, { abortEarly: false, strict: false });
		} catch (err) {
			// Se falhar, retorna erro com mensagens de validação
			return res
				.status(400)
				.json({ error: "Validação falhou", messages: err.errors });
		}

		// 3. Extrai dados do corpo da requisição
		const { name, price, description, category_id, available } = req.body;
		// Extrai nome do arquivo enviado (se houver)
		const { filename } = req.file || {};

		// 4. Cria novo produto no banco de dados
		const newProduct = await Product.create({
			name,
			price,
			description,
			category_id,
			available,
			path: filename, // salva o nome do arquivo da imagem
		});

		// 5. Busca o produto criado com a categoria associada
		const productWithCategory = await Product.findByPk(newProduct.id, {
			include: [
				{
					model: Category,
					as: "category",
				},
			],
		});

		// 6. Retorna o produto criado com status 201 (Created)
		return res.status(201).json(productWithCategory);
	}

	async index(_req, res) {
		const products = await Product.findAll({
			include: [
				{
					model: Category,
					as: "category",
				},
			],
		});

		return res.status(200).json(products);
	}
}

// Exporta instância do controlador
export default new ProductController();
