import express from "express";
const router = express.Router();

router.get("/var3/:n1/:n2/:n3", (req, res) => {
  const n1 = Number(req.params.n1);
  const n2 = Number(req.params.n3);
  const n3 = Number(req.params.n3);

  const resultado = (n3 / n2) + n1;

  res.send(`Resultado: ${resultado}`);
});

export default router;