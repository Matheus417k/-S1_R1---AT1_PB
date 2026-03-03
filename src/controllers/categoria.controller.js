import categoriaModel from "../models/categoria.model.js";

const categoriaController = {

  cadastrar: async (req, res) => {
    try {

      const { descricaoCategoria } = req.body;

      const novaCategoria = {
        descricaoCategoria,
        dataCad: new Date()
      };

      await categoriaModel.insert(novaCategoria);

      res.status(201).json({ message: "Categoria cadastrada com sucesso" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao cadastrar categoria" });
    }
  },

  listarTodos: async (req, res) => {
    try {
      const categorias = await categoriaModel.selectALL();
      res.status(200).json(categorias);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao listar categorias" });
    }
  },

  listarPorId: async (req, res) => {
    try {
      const { id } = req.params;
      const categoria = await categoriaModel.selectById(id);
      res.status(200).json(categoria);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao buscar categoria" });
    }
  },

  atualizar: async (req, res) => {
    try {
      const { id } = req.params;
      const { descricaoCategoria } = req.body;

      await categoriaModel.update(id, { descricaoCategoria });

      res.status(200).json({ message: "Categoria atualizada com sucesso" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao atualizar categoria" });
    }
  },

  excluir: async (req, res) => {
    try {
      const { id } = req.params;
      await categoriaModel.delete(id);
      res.status(200).json({ message: "Categoria removida com sucesso" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro ao remover categoria" });
    }
  }

};

export default categoriaController;