import express from 'express'
const router = express.Router();

// basico

router.get('/ifElse1/:valor_cartao', (req, res) => {
let {valor_cartao} = req.params

if(valor_cartao <= 15000){

    res.send("emprestimo negado")
}
else{(valor_cartao => 15000);
  
    res.send("emprestimo autorizado")
}
});

export default router;
