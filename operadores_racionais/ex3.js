
import express from 'express'
const router = express.Router();

router.get("/pessoas", (req, res) => {
const {qunatidadepessoas, maixmodepessoas} = req.query;

if (qunatidadepessoas > maixmodepessoas) {
res.send("O limite de pessoas foi excedido.")
}
else{
    res.send("No momento pode entrar mais pessoas.")
}
});

export default router;