import express from 'express'
const router = express.Router();

router.get("/var1/:n1/:n2", (req, res) => {
  let n1 = Number(req.params.n1);
  let n2 = Number(req.params.n2);

  if (isNaN(n1) || isNaN(n2)) {
    return res.send("Informe dois números válidos.");
  }

  let resultado = n1 + n2;
  res.send("O resultado é: " + resultado);
});

export default router;

