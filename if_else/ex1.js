import express from 'express'
const router = express.Router();

// import funcao
import { verificarValor } from '../funcoes/if_else.js';

router.get('/ifElse1/:valor_cartao', (req, res) => {
    let {valor_cartao} = req.params
    valor_cartao = parseFloat(valor_cartao)
    let msg = verificarValor(valor_cartao)
    res.send(msg)
});

export default router;
