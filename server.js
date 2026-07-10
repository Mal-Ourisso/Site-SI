import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Rota de API Server-side
app.get("/api/status", (req, res) => {
  res.json({ status: "Servidor rodando", timestamp: new Date(), framework: "Express" });
});

// Serve os arquivos estáticos
app.use(express.static(path.join(__dirname, "dist")));

// Fallback
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

do_nothing = () => {};
