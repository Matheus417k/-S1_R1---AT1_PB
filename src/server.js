import express from "express";
import imageRoutes from "./routes/image.routes.js";
import produtoRoutes from "./routes/produto.routes.js";
import categoriaRoutes from "./routes/categoria.routes.js";
import 'dotenv/config';

const app = express();

app.use(express.json());

app.use('/', imageRoutes);   
app.use('/', produtoRoutes); 
app.use('/', categoriaRoutes);
 
app.listen(process.env.SERVER_PORT, () => {
    console.log(`Servidor rodando em http://localhost:${process.env.SERVER_PORT}`);
});