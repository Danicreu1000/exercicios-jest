import express from 'express'
const router = express.Router();

router.get("/and/:idade/:habilitacao", (req, res) => {
  const idade = Number(req.params.idade);
  const temHabilitacao = req.params.habilitacao.toLowerCase() === "true"; // converte string para boolean

  if (isNaN(idade)) return res.send("Informe uma idade válida.");

  if (idade >= 18 && temHabilitacao) {
    res.send("Pode dirigir.");
  } else {
    res.send("Não pode dirigir.");
  }
});

export default router;