import express from 'express'
const router = express.Router();

// Contagem regressiva com do-while no console
router.get("/doWhile/:i", (req, res) => {
  let i = Number(req.params.i); 
  if (isNaN(i) || i <= 0) {
    return res.send("Informe um número inteiro maior que 0.");
  }

  let resultado = "Contagem regressiva:\n";

  do {
    resultado += `${i}... `;
    i--;
  } while (i > 0);

  resultado += "FIM!";

  res.send(resultado);
});

export default router;