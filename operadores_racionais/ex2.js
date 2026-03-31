import express from 'express'
const router = express.Router();

router.get("/temperatura2/:valor", (req, res) => {
  const temperatura = Number(req.params.valor);

  if (isNaN(temperatura)) {
    return res.send("Informe um número válido para a temperatura.");
  }

  if (temperatura < 19) {
    res.send("A temperatura está baixa");
  } else {
    res.send("A temperatura está ideal ou alta");
  }
});

export default router;