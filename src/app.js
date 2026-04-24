/**
 * app.js
 * -------
 * Responsável por inicializar a aplicação Express.
 *
 * Funcionalidades:
 * - Cria a instância principal do Express.
 * - Configura middlewares para interpretar dados recebidos:
 *   - express.urlencoded: para dados enviados via formulários.
 *   - express.json: para dados enviados em formato JSON.
 * - Carrega e aplica as rotas definidas em routes.js.
 *
 * Dependências:
 * - express: framework web para criação de APIs.
 * - routes: arquivo que centraliza todas as rotas da aplicação.
 *
 * Exporta:
 * - A instância `app`, que será utilizada pelo server.js para iniciar o servidor.
 */
import dotenv from "dotenv";
import express from "express"; // Framework web
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import routes from "./routes.js"; // Arquivo de rotas
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cria a instância principal do Express
const app = express();

// Middleware para interpretar dados de formulários (URL-encoded)
app.use(express.urlencoded({ extended: true }));

// Middleware para interpretar dados em formato JSON
app.use(express.json());

// Servir arquivos estáticos da pasta uploads
app.use("/files", express.static(join(__dirname, "..", "uploads")));

// Aplica as rotas da aplicação
app.use(routes);

// Exporta a instância do Express para ser usada no server.js
export default app;
