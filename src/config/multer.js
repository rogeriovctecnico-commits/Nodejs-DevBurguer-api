// biome-ignore assist/source/organizeImports: <explanation>
import multer from "multer";
import path from "node:path";

const storage = multer.diskStorage({
	destination: path.resolve("uploads"),
	filename: (req, file, cb) => {
		const ext = path.extname(file.originalname);
		const baseName = path.basename(file.originalname, ext);

		// gera data legível: 2026-04-21_11-45-00
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

		cb(null, `${timestamp}-${baseName}${ext}`);
	},
});

const upload = multer({ storage });
export default upload;
