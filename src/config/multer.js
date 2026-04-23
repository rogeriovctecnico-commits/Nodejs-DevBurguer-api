/**
 * upload.js
 * ----------
 * Configuração do middleware Multer para upload de arquivos.
 *
 * Funcionalidades:
 * - Define o destino dos arquivos enviados (pasta "uploads").
 * - Gera nomes únicos para os arquivos usando timestamp + nome original.
 * - Exporta o middleware configurado para ser usado em rotas que recebem arquivos.
 *
 * Dependências:
 * - multer: biblioteca para lidar com uploads multipart/form-data.
 * - path: módulo nativo do Node.js para manipulação de caminhos de arquivos.
 *
 * Uso:
 * - Importar `upload` e aplicar em rotas que precisam receber arquivos.
 *   Exemplo: routes.post("/products", upload.single("file"), ProductController.store)
 */

import multer from "multer"; // Biblioteca para upload de arquivos
import path from "node:path"; // Módulo nativo para manipulação de caminhos

// Configuração de armazenamento do Multer
const storage = multer.diskStorage({
	// Define a pasta de destino dos arquivos enviados
	destination: path.resolve("uploads"),

	// Define o nome do arquivo salvo
	filename: (_req, file, cb) => {
		// Extrai a extensão do arquivo (ex.: .jpg, .png)
		const ext = path.extname(file.originalname);

		// Extrai o nome base do arquivo sem extensão
		const baseName = path.basename(file.originalname, ext);

		// Gera timestamp legível (ex.: 2026-04-21_11-45-00)
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

		// Concatena timestamp + nome original + extensão
		cb(null, `${timestamp}-${baseName}${ext}`);
	},
});

// Cria instância do Multer com a configuração de storage
const upload = multer({ storage });

// Exporta o middleware para uso em rotas
export default upload;
