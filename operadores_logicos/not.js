import express from 'express'
const router = express.Router();

router.get("/not/:chuva", (req, res) => {
  const estaChovendo = req.params.chuva.toLowerCase() === "true"; // converte string para boolean

  if (!estaChovendo) {
    res.send("Podemos sair para passear!");
  } else {
    res.send("Melhor ficar em casa.");
  }
});

export default router;

