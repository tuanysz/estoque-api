import express from "express";
import { PrismaClient } from "./generated/prisma/index.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());
const prisma = new PrismaClient();

app.post("/estoque", async (req, res) => {
  console.log(req.body);

  if (!req.body.name || !req.body.quantity || !req.body.amount) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios." });
  }
  try {
    const produtos = await prisma.novoProduto.create({
      data: {
        name: req.body.name,
        quantity: parseInt(req.body.quantity),
        amount: parseFloat(req.body.amount),
      },
    });
    res.status(201).json(produtos);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erro ao criar produto.", details: error.message });
  }
});

app.get("/estoque", async (req, res) => {
  try {
    const produtos = await prisma.novoProduto.findMany();
    res.status(200).json(produtos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar produtos." });
  }
});

app.put("/estoque/:id", async (req, res) => {
  try {
    const produtoAtualizado = await prisma.novoProduto.update({
      where: { id: req.params.id },
      data: {
        name: req.body.name,
        quantity: parseInt(req.body.quantity),
        amount: parseFloat(req.body.amount),
      },
    });
    res.status(200).json(produtoAtualizado);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erro ao atualizar produto.", details: error.message });
  }
});

app.delete("/estoque/:id", async (req, res) => {
  try {
    const produtoDeletado = await prisma.novoProduto.delete({
      where: { id: req.params.id },
    });
    res
      .status(200)
      .json({ mensagem: "Produto deletado com sucesso", produtoDeletado });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Erro ao deletar produto.", details: error.message });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000/estoque");
});
