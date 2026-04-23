/**
 * routes.js
 * ----------
 * Responsável por centralizar todas as rotas da aplicação.
 *
 * Funcionalidades:
 * - Define rotas para autenticação de sessão, cadastro de usuários e produtos.
 * - Aplica middleware de autenticação (authMiddleware) para proteger rotas.
 * - Configura upload de arquivos (multer) para produtos com imagem.
 *
 * Dependências:
 * - express: framework web para criação de rotas.
 * - ProductController: controlador responsável por produtos.
 * - SessionController: controlador responsável por login/autenticação.
 * - UserController: controlador responsável por usuários.
 * - authMiddleware: middleware que valida tokens JWT.
 * - upload: configuração do multer para upload de arquivos.
 *
 * Exporta:
 * - O objeto `routes` com todas as rotas definidas.
 */
import { Router } from "express";
import ProductController from "./app/controllers/ProductController.js";
import SessionController from "./app/controllers/SessionController.js";
import UserController from "./app/controllers/UserController.js";
import authMiddleware from "./app/middlewares/auth.js";
import upload from "./config/multer.js";
import CategoryController from "./app/controllers/CategoryController.js";

const routes = new Router();

// ----------------------
// Rotas públicas
// ----------------------

// Cadastro de usuário (sem token)
routes.post("/users", UserController.store);

// Login de usuário (sem token)
routes.post("/session", SessionController.store);

// ----------------------
// Rotas privadas (com token)
// ----------------------
routes.use("/products", authMiddleware);
// Cadastro de produto com upload de imagem
routes.post(
	"/products",
	upload.single("file"), // Middleware para upload de arquivo único
	ProductController.store, // Controller que processa o cadastro
);

// Listagem de produtos
routes.get(
	"/products",
	ProductController.index, // Controller que lista os produtos
);
// rotas de categories
// Cadastro de categories sem token
routes.post(
	"/categories",
	CategoryController.store, // Controller que processa o cadastro
);
// rotas de categorias com token
routes.use("/categories", authMiddleware);
// Listagem de produtos
routes.get(
	"/categories",
	CategoryController.index, // Controller que lista os produtos
);

export default routes;
