import express from 'express'
const router = express.Router();

router.get("/map", (req, res) => {
  const numeros = [1, 2, 3, 4, 5];

  const dobrados = numeros.map(numero => numero * 2);

  const resultado = `
O array original é: [${numeros.join(', ')}]
O novo array com valores dobrados é: [${dobrados.join(', ')}]
  `;

  res.send(resultado);
});

export default router;
