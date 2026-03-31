import express from "express";
const router = express.Router();

router.post("/vetor1", (req, res) => {
  let { nomes } = req.body;

  // validação básica
  if (!Array.isArray(nomes)) {
    return res.send("Envie um array de nomes no body.");
  }

  let resultado = `Vetor inicial: ${nomes.join(", ")} | `;

  // Mostrar nomes individualmente
  nomes.forEach((nome, index) => {
    resultado += `Nome ${index + 1}: ${nome} | `;
  });

  // Adicionar um nome
  nomes.push("João");

  resultado += `Depois de adicionar: ${nomes.join(", ")}`;

  res.send(resultado);
});

export default router;