
import express from 'express'
const router = express.Router();


router.get("/transa/:valor_cartao/:valor_transacao", (req, res) => {
 
const {valor_cartao,valor_transacao} = req.params;

if (valor_transacao <= valor_cartao){
    res.send("transação concluída."); 
}
else{
    res.send("Transação cancelada.")
};
});

export default router;
