import { Router } from "express";
import categoriaController from "../controllers/categoria.controller.js";

const categoriaRoutes = Router();

categoriaRoutes.post("/categorias", categoriaController.cadastrar);
categoriaRoutes.get("/categorias", categoriaController.listarTodos);
categoriaRoutes.get("/categorias/:id", categoriaController.listarPorId);
categoriaRoutes.put("/categorias/:id", categoriaController.atualizar);
categoriaRoutes.delete("/categorias/:id", categoriaController.excluir);

export default categoriaRoutes;