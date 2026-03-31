import express from 'express'
const router = express.Router();

router.get("/dia/:dia", (req, res) => {
  const { dia } = req.params; // só troquei req.body por req.params
  let diaNome;

  switch(Number(dia)){
      case 1: diaNome = 'Domingo'; break;
      case 2: diaNome = 'Segunda'; break;
      case 3: diaNome = 'Terça'; break;
      case 4: diaNome = 'Quarta'; break;
      case 5: diaNome = 'Quinta'; break;
      case 6: diaNome = 'Sexta'; break;
      case 7: diaNome = 'Sábado'; break;
      default: diaNome = 'Dia inválido';
  }

  res.send(diaNome);
});

export default router;