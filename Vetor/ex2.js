import express from "express";
const router = express.Router();

router.post("/vetor2", (req, res) => {
  const { numeros } = req.body;
  if (!numeros || !Array.isArray(numeros)) {
    return res.status(400).send("Envie um array de números no body");
  }

  let contador = 0;

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      contador++;
    }
  }

  res.send(`Quantidade de números pares: ${contador}`);
});

export default router;