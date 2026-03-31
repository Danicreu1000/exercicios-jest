import express from 'express'
const router = express.Router();

// Simples
router.get('/ifElse3/:idade', (req, res) => {
  const idade = Number(req.params.idade);

  if (idade >= 18) {
    res.send("você precisa votar!");
  } else {
    res.send("você ainda não precisa votar!");
  }
});

export default router;