import express from 'express'
const router = express.Router();

router.get("/while", (req, res) => {
  let numero = Number(req.query.numero); 
  if (isNaN(numero)) {
    return res.send("Informe um número válido na query: ?numero=7");
  }

  let i = 1;
  let resultado = `Tabuada do ${numero}:\n`;

  while (i <= 10) {
    resultado += `${numero} x ${i} = ${numero * i}\n`;
    i++;
  }

  res.send(resultado);
});

export default router;