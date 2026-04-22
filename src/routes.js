import { Router } from "express";
import ProductController from "./app/controllers/ProductController.js";
import SessionController from "./app/controllers/SessionController.js";
import UserController from "./app/controllers/UserController.js";
import upload from "./config/multer.js"; // aqui é o multer configurado

const routes = new Router();

// Sessão
routes.post("/session", SessionController.store);

// Usuários
routes.post("/users", UserController.store);

// Produtos (com upload de imagem)
routes.post("/products", upload.single("file"), ProductController.store);

export default routes;
