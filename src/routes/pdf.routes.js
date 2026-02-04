import { Router } from "express";
import pdfController from "../controllers/pdf.controller.js";
const pdfRouter = Router();

pdfRouter.get("/relatorio", pdfController.selecionaTodos);

export default pdfRouter;
