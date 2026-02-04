import doc from "pdfkit";
import pdfModel from "../models/pdf.model.js";
import pdfDocument from "pdfkit";

const pdfController = {
  /**
   * Gera um relatório em PDF com os dados dos produtos no estoque.
   *
   * @param {Object} req - Objeto de requisição do Express.
   * @param {Object} res - Objeto de resposta do Express.
   * @returns {void}
   * @description
   * Este método consulta o banco de dados para obter todos os produtos em estoque
   * e gera um relatório em PDF com esses dados. Se não houver dados, retorna uma mensagem informando que
   * não há dados para gerar o relatório. O PDF é enviado como resposta para download.
   * @example
   * // Exemplo de uso em uma rota Express
   * app.get('/relatorio/pdf', pdfController.selecionaTodos);
   *
   */
  selecionaTodos: async (req, res) => {
    try {
      const data = await pdfModel.selectAll();
      console.log("Resultado", data);
      if (data.length == 0) {
        return res
          .status(200)
          .json({ message: "Não há dados para gerar o relatório solicitado" });
      }

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="relatorio.pdf"',
      );

      const documento = new pdfDocument();
      documento.pipe(res);

      documento
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(data.title || "Relatório de Estoque", {
          align: "center",
        });

      documento.moveDown();

      const rowHeight = 20;

      let posV = documento.y;

      documento.fontSize(12);

      // Cabeçalho

      // documento.text("ID", 50, posV);
      // documento.text("Produto", 150, posV);
      // documento.text("Preço", 250, posV);
      // documento.text("Quantididade", 350, posV);

      documento.text("Produto", 50, posV);
      documento.text("Quantididade", 300, posV);
      documento.text("Preço", 450, posV);

      documento
        .moveTo(50, posV + 15)
        .lineTo(550, posV + 15)
        .stroke();

      documento.font("Helvetica");

      posV += rowHeight;

      data.forEach((item) => {
        //verifica quebra de página
        if (posV > documento.page.height - 50) {
          documento.addPage();
          posV = 50;
        }
        documento
          .moveTo(50, posV - 5)
          .lineTo(50, posV + 15)
          .stroke();
        // Use 'item' para popular
        documento.text(item.nome, 50, posV);

        // é a metade entre 50 e 450 (posição do preço)
        documento
          .moveTo(290, posV - 5)
          .lineTo(290, posV + 15)
          .stroke();

        documento.text(item.quantidade, 300, posV);
        documento
          .moveTo(440, posV - 5)
          .lineTo(440, posV + 15)
          .stroke();
        documento.text(`R$ ${item.preco}`, 450, posV);
        documento
          .moveTo(550, posV - 5)
          .lineTo(550, posV + 15)
          .stroke();

        // Cria lnha horizontal
        documento
          .moveTo(50, posV + 15)
          .lineTo(550, posV + 15)
          .stroke();
        posV += rowHeight;
      });

      // finalizando o PDF

      documento.end();
      res.status(200);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Ocorreu um erro no servidor" });
    }
  },
};

export default pdfController;
