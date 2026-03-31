import express from 'express'
const router = express.Router();

router.get("/or/:dinheiro/:cartao", (req, res) => {
  const temDinheiro = req.params.dinheiro.toLowerCase() === "true";
  const temCartao = req.params.cartao.toLowerCase() === "true";

  if (temDinheiro || temCartao) {
    res.send("Pode realizar a compra.");
  } else {
    res.send("Não pode realizar a compra.");
  }
});

export default router;