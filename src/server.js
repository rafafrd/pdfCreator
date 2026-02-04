import express from "express";
import pdfRoutes from "./routes/pdf.routes.js";
import "dotenv/config.js";

const app = express();
app.use("/", pdfRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Rodando em localhost:${PORT}`);
});
