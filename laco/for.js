import express from 'express'
const router = express.Router();

router.get("/for/:n", (req, res) => {
  const n = Number(req.params.n); 
  if (isNaN(n) || n <= 0) {
    return res.send("Informe um número inteiro maior que 0.");
  }

  let soma = 0;

  for (let i = 1; i <= n; i++) {
    soma += i;
  }

  res.send(`A soma dos primeiros ${n} números é: ${soma}`);
});

export default router;