import pool from "../config/db.js";

const pdfModel = {
  selectAll: async () => {
    const sql = "SELECT * FROM produtos;";
    const [rows] = await pool.execute(sql);
    return rows;
  },
};

export default pdfModel;
