import pool from "../config/db.js";

const categoriaModel = {

  insert: async (categoria) => {
    const sql = `
      INSERT INTO Categoria 
      (descricaoCategoria, dataCad)
      VALUES (?,?)
    `;

    const values = [
      categoria.descricaoCategoria,
      categoria.dataCad
    ];

    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  selectALL: async () => {
    const sql = "SELECT * FROM Categoria";
    const [rows] = await pool.execute(sql);
    return rows;
  },

  selectById: async (id) => {
    const sql = "SELECT * FROM Categoria WHERE idCategoria = ?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
  },

  update: async (id, categoria) => {
    const sql = `
      UPDATE Categoria SET
      descricaoCategoria = ?
      WHERE idCategoria = ?
    `;

    const values = [
      categoria.descricaoCategoria,
      id
    ];

    const [rows] = await pool.execute(sql, values);
    return rows;
  },

  delete: async (id) => {
    const sql = "DELETE FROM Categoria WHERE idCategoria = ?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
  }

};

export default categoriaModel;