import express from 'express'
const router = express.Router();

router.get('/ifElse2', (req, res) => {
  const {genero} = req.query;
  const idade = Number(req.query.idade);

  if (genero === "feminino") {
    res.send("você não precisa se alistar.");
  } else if (genero === "masculino") {
    if (idade >= 18 && idade <= 45) {
      res.send("você precisa se alistar no exército.");
    } else if (idade < 18) {
      res.send("você ainda não precisa se alistar.");
    } else {
      res.send("Você não se enquadra na idade de alistamento obrigatório.");
    }
  } else {
    res.send("Gênero inválido.");
  }
});

export default router;