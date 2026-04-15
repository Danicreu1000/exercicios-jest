import express from 'express'
import { alistamento } from '../funcoes/if_else';
const router = express.Router();

router.get('/ifElse2', (req, res) => {
  const {genero} = req.query;
  const idade = Number(req.query.idade);
  const msg = alistamento(genero,idade)
  res.send(msg)


});

export default router;