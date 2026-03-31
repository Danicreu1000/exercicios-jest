import express from 'express'
const router = express.Router();

router.get("/forEach/:itens", (req, res) => {
  const { itens } = req.params;

  // Separar a string por vírgula e criar array
  const lista = itens.split(",");

  let resultado = "Lista de Compras:\n";

  lista.forEach(item => {
    resultado += `- ${item}\n`;
  });

  res.send(resultado);
});

export default router;